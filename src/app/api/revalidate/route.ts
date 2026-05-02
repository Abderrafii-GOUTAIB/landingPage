import { revalidateTag, revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

/**
 * Strapi webhook → Next.js on-demand revalidation.
 *
 * Configure in Strapi admin:
 *   Settings → Webhooks → Add webhook
 *   URL: https://your-domain.com/api/revalidate?secret=<REVALIDATE_SECRET>
 *   Events: entry.create, entry.update, entry.delete, entry.publish, entry.unpublish
 */
export async function POST(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get("secret");

  if (secret !== process.env.REVALIDATE_SECRET) {
    return NextResponse.json({ message: "Invalid secret" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as {
      model?: string;
      event?: string;
    };

    const model = body.model ?? "";

    // Map Strapi model names to Next.js cache tags (must match the tag in strapiGet)
    const tagMap: Record<string, string> = {
      hero: "hero",
      "site-setting": "site-setting",
      chapter: "chapters",
      reel: "reels",
      "magazine-photo": "magazine-photos",
      offer: "offers",
    };

    const tag = tagMap[model];
    if (tag) {
      revalidateTag(tag, "default");
    }

    // Always revalidate the home page
    revalidatePath("/");

    return NextResponse.json({
      revalidated: true,
      model,
      tag: tag ?? "path-only",
    });
  } catch {
    return NextResponse.json(
      { message: "Revalidation failed" },
      { status: 500 }
    );
  }
}
