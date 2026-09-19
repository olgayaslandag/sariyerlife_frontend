import Hero from "@/components/Hero";
import NewsSection from "@/components/NewsSection";
import DiscoverSection from "@/components/DiscoverSection";
import EventsSection from "@/components/EventsSection";
import PlacesSection from "@/components/PlacesSection";
import PharmacySection from "@/components/PharmacySection";
import TvSection from "@/components/TvSection";
import InstagramSection from "@/components/InstagramSection";

export default function HomePage() {
  return (
    <main id="top">
      <Hero />
      <NewsSection />
      <DiscoverSection />
      <EventsSection />
      <PlacesSection />
      <PharmacySection />
      <InstagramSection />
      <TvSection />
    </main>
  );
}
