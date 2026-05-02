import TopBar from "@/components/sections/TopBar";
import Navigation from "@/components/sections/Navigation";
import Marquee from "@/components/sections/Marquee";
import Hero from "@/components/sections/Hero";
import Chapters from "@/components/sections/Chapters";
import PullQuote from "@/components/sections/PullQuote";
import Magazine from "@/components/sections/Magazine";
import Reels from "@/components/sections/Reels";
import Order from "@/components/sections/Order";
import Footer from "@/components/sections/Footer";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";
import {
  fetchHero,
  fetchSiteSettings,
  fetchChapters,
  fetchReels,
  fetchMagazinePhotos,
  fetchOffers,
} from "@/lib/strapi";

/**
 * ISR: re-render at most every 60 s when a request comes in.
 * Strapi's webhook at /api/revalidate will also trigger on-demand
 * revalidation whenever an editor saves or publishes content.
 */
export const revalidate = 60;

export default async function Page() {
  // Fetch all CMS data in parallel; each helper returns null/[] on error
  // so a Strapi outage never crashes the page — it falls back to constants.
  const [settings, hero, chapters, reels, photos, offers] = await Promise.all([
    fetchSiteSettings(),
    fetchHero(),
    fetchChapters(),
    fetchReels(),
    fetchMagazinePhotos(),
    fetchOffers(),
  ]);

  return (
    <>
      <TopBar data={settings} />
      <Navigation data={settings} />
      <main>
        <Hero data={hero} />
        <Marquee />
        <Chapters data={chapters} />
        <PullQuote />
        <Magazine data={photos} />
        {/* <Reels data={reels} /> */}
        <Order data={offers} />
      </main>
      <Footer data={settings} />
      <WhatsAppFloat data={settings} />
    </>
  );
}
