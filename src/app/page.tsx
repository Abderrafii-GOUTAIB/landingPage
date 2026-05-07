import TopBar from "@/components/sections/TopBar";
import Navigation from "@/components/sections/Navigation";
import Marquee from "@/components/sections/Marquee";
import Hero from "@/components/sections/Hero";
import Chapters from "@/components/sections/Chapters";
import PullQuote from "@/components/sections/PullQuote";
import Magazine from "@/components/sections/Magazine";
import Order from "@/components/sections/Order";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";
import StickyBar from "@/components/ui/StickyBar";
import {
  fetchHero,
  fetchSiteSettings,
  fetchChapters,
  fetchMagazinePhotos,
  fetchOffers,
} from "@/lib/strapi";

export const revalidate = 60;

export default async function Page() {
  const [settings, hero, chapters, photos, offers] = await Promise.all([
    fetchSiteSettings(),
    fetchHero(),
    fetchChapters(),
    fetchMagazinePhotos(),
    fetchOffers(),
  ]);

  return (
    <>
      <TopBar data={settings} />
      <Navigation data={settings} />
      <main className="pb-16 sm:pb-0">
        <Hero data={hero} />
        <Marquee />
        <PullQuote />
        <Chapters data={chapters} />
        <Magazine data={photos} />
        <Order data={offers} />
      </main>
      <WhatsAppFloat data={settings} />
      <StickyBar />
    </>
  );
}
