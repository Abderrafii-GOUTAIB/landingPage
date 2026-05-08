import { NextResponse, after } from "next/server";

const PS_URL      = (process.env.PRESTASHOP_URL ?? "").replace(/\/$/, "");
const PS_KEY      = process.env.PRESTASHOP_API_KEY ?? "";
const CURRENCY_ID = Number.parseInt(process.env.PS_CURRENCY_ID  ?? "1");
const LANG_ID     = Number.parseInt(process.env.PS_LANG_ID      ?? "1");
const COD_STATE_ID = Number.parseInt(process.env.PS_COD_STATE_ID ?? "12");

/* Fallback placeholder used only if real customer/address creation fails */
const LP_CUSTOMER_ID = Number.parseInt(process.env.PS_LP_CUSTOMER_ID ?? "1");
const LP_ADDRESS_ID  = Number.parseInt(process.env.PS_LP_ADDRESS_ID  ?? "1");

const PRODUCT_ID   = 162;
const CARRIER_ID   = 33;
const MA_COUNTRY_ID = Number.parseInt(process.env.PS_COUNTRY_ID ?? "152");

const COMBOS: Record<string, number> = {
  /* original PS combinations */
  hazel:        452,
  blue:         453,
  grey:         454,
  marron:       455,
  honey:        456,
  /* new PS combinations (created 2026-05-07) */
  la_gray:      457,
  liomet:       458,
  morengo:      459,
  candy_brown:  460,
  pixie_green:  461,
  pixie_bleu:   462,
  spanish_gray: 463,
  diva_green:   464,
  nutella:      465,
  lemon:        466,
  pale_gray:    467,
};

function authHeader() {
  return `Basic ${Buffer.from(`${PS_KEY}:`).toString("base64")}`;
}

async function psPost(resource: string, xml: string): Promise<string> {
  const res = await fetch(`${PS_URL}/api/${resource}`, {
    method: "POST",
    headers: { Authorization: authHeader(), "Content-Type": "text/xml; charset=UTF-8" },
    body: xml,
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`PS /${resource} ${res.status}: ${text.slice(0, 300)}`);
  return text;
}

async function createCart(xml: string): Promise<number> {
  const res = await fetch(`${PS_URL}/api/carts`, {
    method: "POST",
    headers: { Authorization: authHeader(), "Content-Type": "text/xml; charset=UTF-8" },
    body: xml,
  });
  const text = await res.text();
  const id = extractId(text);
  if (id) return id;
  throw new Error(`Cart creation failed. Response: ${text.slice(0, 400)}`);
}

async function psPut(resource: string, id: number, xml: string): Promise<string> {
  const res = await fetch(`${PS_URL}/api/${resource}/${id}`, {
    method: "PUT",
    headers: { Authorization: authHeader(), "Content-Type": "text/xml; charset=UTF-8" },
    body: xml,
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`PS PUT /${resource}/${id} ${res.status}: ${text.slice(0, 300)}`);
  return text;
}

function extractId(xml: string): number {
  const m = /<id[^>]*>\s*(?:<!\[CDATA\[)?(\d+)(?:\]\]>)?\s*<\/id>/.exec(xml);
  return m ? Number.parseInt(m[1]) : 0;
}

function esc(s: string) {
  return s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

// PS name fields reject digits and special chars — strip them, keep letters + spaces + hyphens
function psName(s: string): string {
  const cleaned = s.replace(/[0-9!<>,;?=+()@#"°{}_$%:¤|]/g, " ").replace(/\s+/g, " ").trim();
  return cleaned || "LP";
}

async function createCustomer(firstName: string, lastName: string): Promise<number> {
  const email = `lp.${Date.now()}@order.liometlenses.ma`;
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<prestashop xmlns:xlink="http://www.w3.org/1999/xlink">
  <customer>
    <firstname><![CDATA[${esc(firstName)}]]></firstname>
    <lastname><![CDATA[${esc(lastName)}]]></lastname>
    <email><![CDATA[${email}]]></email>
    <passwd><![CDATA[Lp${Math.random().toString(36).slice(2, 10)}!]]></passwd>
    <id_default_group>3</id_default_group>
    <id_lang>${LANG_ID}</id_lang>
  </customer>
</prestashop>`;
  const resp = await psPost("customers", xml);
  return extractId(resp);
}

async function createAddress(
  customerId: number,
  firstName: string,
  lastName: string,
  address: string,
  city: string,
  phone: string,
): Promise<number> {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<prestashop xmlns:xlink="http://www.w3.org/1999/xlink">
  <address>
    <id_customer>${customerId}</id_customer>
    <id_country>${MA_COUNTRY_ID}</id_country>
    <alias><![CDATA[Livraison]]></alias>
    <firstname><![CDATA[${esc(firstName)}]]></firstname>
    <lastname><![CDATA[${esc(lastName)}]]></lastname>
    <address1><![CDATA[${esc(address)}]]></address1>
    <city><![CDATA[${esc(city)}]]></city>
    <phone><![CDATA[${esc(phone)}]]></phone>
  </address>
</prestashop>`;
  // Fetch directly — onepagecheckoutps hook returns non-OK but address IS saved
  const res = await fetch(`${PS_URL}/api/addresses`, {
    method: "POST",
    headers: { Authorization: authHeader(), "Content-Type": "text/xml; charset=UTF-8" },
    body: xml,
  });
  const text = await res.text();
  const id = extractId(text);
  if (id) return id;

  // Hook crashed — recover by looking up the address we just created
  const lookup = await fetch(
    `${PS_URL}/api/addresses?filter%5Bid_customer%5D=${customerId}&display=full`,
    { headers: { Authorization: authHeader() } }
  );
  const lookupText = await lookup.text();
  const allIds = [...lookupText.matchAll(/<id[^>]*>\s*(?:<!\[CDATA\[)?(\d+)(?:\]\]>)?\s*<\/id>/g)]
    .map(m => Number.parseInt(m[1]));
  return allIds.length ? Math.max(...allIds) : 0;
}

export async function POST(req: Request) {
  try {
    const body = await req.json() as {
      fullName:   string;
      phone:      string;
      city:       string;
      address:    string;
      color:      string;
      color2:     string;
      isDuo:      boolean;
      offerTitle: string;
      offerPrice: number;
    };

    const { fullName, phone, city, address, color, color2, isDuo, offerTitle, offerPrice } = body;

    const price = offerPrice.toFixed(2);

    const colorNote = isDuo
      ? `اللون 1: ${color} | اللون 2: ${color2}`
      : `اللون: ${color}`;

    /* ── 1. Create real customer (order shows real name in back-office) ── */
    const cleanName = psName(fullName);
    const spaceIdx  = cleanName.indexOf(" ");
    const firstName = spaceIdx > 0 ? cleanName.slice(0, spaceIdx) : cleanName;
    const lastName  = spaceIdx > 0 ? cleanName.slice(spaceIdx + 1) : cleanName;

    let customerId = LP_CUSTOMER_ID;
    try {
      const cid = await createCustomer(firstName, lastName);
      if (cid) customerId = cid;
    } catch (e) {
      console.error("[checkout] createCustomer failed:", e);
    }

    /* Address created after response — LP fallback used for cart/order */
    const addressId = LP_ADDRESS_ID;

    /* ── 2. Create empty cart ── */
    const emptyCartXml = `<?xml version="1.0" encoding="UTF-8"?>
<prestashop xmlns:xlink="http://www.w3.org/1999/xlink">
  <cart>
    <id_currency>${CURRENCY_ID}</id_currency>
    <id_lang>${LANG_ID}</id_lang>
    <id_customer>${customerId}</id_customer>
    <id_address_delivery>${addressId}</id_address_delivery>
    <id_address_invoice>${addressId}</id_address_invoice>
    <id_carrier>${CARRIER_ID}</id_carrier>
    <id_shop>1</id_shop>
    <recyclable>0</recyclable>
    <gift>0</gift>
  </cart>
</prestashop>`;

    const cartId = await createCart(emptyCartXml);
    if (!cartId) throw new Error("Cart creation failed");

    /* ── 3. Add products via PUT ── */
    const combo1 = COMBOS[color]  ?? COMBOS.marron;
    const combo2 = COMBOS[color2] ?? combo1;

    const cartRowXml = (comboId: number) =>
      `<cart_row>
        <id_product>${PRODUCT_ID}</id_product>
        <id_product_attribute>${comboId}</id_product_attribute>
        <quantity>1</quantity>
        <id_address_delivery>${addressId}</id_address_delivery>
      </cart_row>`;

    const rowsXml = isDuo ? cartRowXml(combo1) + cartRowXml(combo2) : cartRowXml(combo1);

    await psPut("carts", cartId, `<?xml version="1.0" encoding="UTF-8"?>
<prestashop xmlns:xlink="http://www.w3.org/1999/xlink">
  <cart>
    <id>${cartId}</id>
    <id_currency>${CURRENCY_ID}</id_currency>
    <id_lang>${LANG_ID}</id_lang>
    <id_customer>${customerId}</id_customer>
    <id_address_delivery>${addressId}</id_address_delivery>
    <id_address_invoice>${addressId}</id_address_invoice>
    <id_carrier>${CARRIER_ID}</id_carrier>
    <id_shop>1</id_shop>
    <recyclable>0</recyclable>
    <gift>0</gift>
    <associations>
      <cart_rows nodeType="cart_row" virtual="false">
        ${rowsXml}
      </cart_rows>
    </associations>
  </cart>
</prestashop>`);

    /* ── 4. Create order ── */
    const note = [
      `🛍 Landing Page · ${esc(offerTitle)}`,
      `👤 ${esc(fullName)}`,
      `📞 ${esc(phone)}`,
      `📍 ${esc(address)}, ${esc(city)}`,
      `🎨 ${colorNote}`,
    ].join(" | ");

    const orderXmlRes = await psPost("orders", `<?xml version="1.0" encoding="UTF-8"?>
<prestashop xmlns:xlink="http://www.w3.org/1999/xlink">
  <order>
    <id_address_delivery>${addressId}</id_address_delivery>
    <id_address_invoice>${addressId}</id_address_invoice>
    <id_cart>${cartId}</id_cart>
    <id_currency>${CURRENCY_ID}</id_currency>
    <id_lang>${LANG_ID}</id_lang>
    <id_customer>${customerId}</id_customer>
    <id_carrier>${CARRIER_ID}</id_carrier>
    <id_shop>1</id_shop>
    <module><![CDATA[ps_cashondelivery]]></module>
    <payment><![CDATA[Paiement à la livraison]]></payment>
    <conversion_rate>1.000000</conversion_rate>
    <current_state>${COD_STATE_ID}</current_state>
    <total_paid>${price}</total_paid>
    <total_paid_tax_incl>${price}</total_paid_tax_incl>
    <total_paid_tax_excl>${price}</total_paid_tax_excl>
    <total_paid_real>0</total_paid_real>
    <total_products>${price}</total_products>
    <total_products_wt>${price}</total_products_wt>
    <total_shipping>0</total_shipping>
    <total_shipping_tax_excl>0</total_shipping_tax_excl>
    <total_shipping_tax_incl>0</total_shipping_tax_incl>
    <total_wrapping>0</total_wrapping>
    <total_discounts>0</total_discounts>
    <note><![CDATA[${note}]]></note>
  </order>
</prestashop>`);

    const orderId = extractId(orderXmlRes);
    if (!orderId) throw new Error("Order creation failed — no ID in response");

    /* Create address after response — customer already linked to order above */
    after(async () => {
      if (customerId === LP_CUSTOMER_ID) return;
      try {
        await createAddress(customerId, firstName, lastName, address, city, phone);
      } catch (e) {
        console.error("[checkout/after] address creation failed:", e);
      }
    });

    return NextResponse.json({ success: true, orderId });
  } catch (err) {
    console.error("[/api/checkout]", err);
    return NextResponse.json(
      { success: false, error: (err as Error).message },
      { status: 500 }
    );
  }
}
