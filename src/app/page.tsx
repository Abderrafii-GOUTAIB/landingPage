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

export default function Page() {
  return (
    <>
      <TopBar />
      <Navigation />
      <main className="pb-16 sm:pb-0">
        <Hero />
        <Marquee />
        <PullQuote />
        <Chapters />
        <Magazine />
        <Order />
      </main>
      <WhatsAppFloat />
      <StickyBar />
    </>
  );
}
