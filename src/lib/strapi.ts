import type {
  StrapiCollection,
  StrapiSingle,
  StrapiHero,
  StrapiSiteSetting,
  StrapiChapter,
  StrapiReel,
  StrapiMagazinePhoto,
  StrapiOffer,
} from "./strapi-types";

const STRAPI_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL ?? "http://localhost:1337";
const STRAPI_TOKEN = process.env.STRAPI_API_TOKEN ?? "";

/** ISR revalidation window in seconds */
const REVALIDATE = 60;

async function strapiGet<T>(
  path: string,
  params: Record<string, string> = {}
): Promise<T> {
  const url = new URL(`${STRAPI_URL}/api${path}`);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));

  const res = await fetch(url.toString(), {
    headers: {
      "Content-Type": "application/json",
      ...(STRAPI_TOKEN ? { Authorization: `Bearer ${STRAPI_TOKEN}` } : {}),
    },
    next: { revalidate: REVALIDATE, tags: [path.replace("/", "")] },
  });

  if (!res.ok) {
    throw new Error(`Strapi ${res.status}: GET ${path}`);
  }

  return res.json() as Promise<T>;
}

/* ─── Public fetch functions ─── */

export async function fetchHero(): Promise<StrapiHero | null> {
  try {
    const res = await strapiGet<StrapiSingle<StrapiHero>>(
      "/hero",
      { "populate[0]": "video1", "populate[1]": "video2", "populate[2]": "titleImage" }
    );
    return res.data ?? null;
  } catch {
    return null;
  }
}

export async function fetchSiteSettings(): Promise<StrapiSiteSetting | null> {
  try {
    const res = await strapiGet<StrapiSingle<StrapiSiteSetting>>(
      "/site-setting",
      { populate: "logo" }
    );
    return res.data ?? null;
  } catch {
    return null;
  }
}

export async function fetchChapters(): Promise<StrapiChapter[]> {
  try {
    const res = await strapiGet<StrapiCollection<StrapiChapter>>(
      "/chapters",
      { "sort[0]": "sortOrder:asc", "pagination[pageSize]": "10" }
    );
    return res.data ?? [];
  } catch {
    return [];
  }
}

export async function fetchReels(): Promise<StrapiReel[]> {
  try {
    const res = await strapiGet<StrapiCollection<StrapiReel>>(
      "/reels",
      {
        "sort[0]": "sortOrder:asc",
        "pagination[pageSize]": "12",
        populate: "video,thumbnail",
      }
    );
    return res.data ?? [];
  } catch {
    return [];
  }
}

export async function fetchMagazinePhotos(): Promise<StrapiMagazinePhoto[]> {
  try {
    const res = await strapiGet<StrapiCollection<StrapiMagazinePhoto>>(
      "/magazine-photos",
      {
        "sort[0]": "sortOrder:asc",
        "pagination[pageSize]": "10",
        populate: "image",
      }
    );
    return res.data ?? [];
  } catch {
    return [];
  }
}

export async function fetchOffers(): Promise<StrapiOffer[]> {
  try {
    const res = await strapiGet<StrapiCollection<StrapiOffer>>(
      "/offers",
      {
        "sort[0]": "sortOrder:asc",
        "pagination[pageSize]": "10",
        populate: "image",
      }
    );
    return res.data ?? [];
  } catch {
    return [];
  }
}

/* ─── Helper: absolute URL for Strapi media ─── */
export function strapiMediaUrl(url: string | undefined | null): string {
  if (!url) return "";
  if (url.startsWith("http")) return url;
  if (!STRAPI_URL || STRAPI_URL === "http://localhost:1337") {
    // No remote Strapi — serve from /public directly
    return url;
  }
  return `${STRAPI_URL}${url}`;
}
