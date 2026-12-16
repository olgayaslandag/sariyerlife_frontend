import Hero from "@/components/Hero";
import NewsSection from "@/components/NewsSection";
import DiscoverSection from "@/components/DiscoverSection";
import EventsSection from "@/components/EventsSection";
import PlacesSection from "@/components/PlacesSection";
import PharmacySection from "@/components/PharmacySection";
import InstagramSection from "@/components/InstagramSection";
import TvSection from "@/components/TvSection";
import { getAllContent } from "@/lib/content-live";

export const revalidate = 86400;

export default async function HomePage() {
  const content = await getAllContent();

  return (
    <main id="top">
      <Hero initialSlides={content.heroSlides} />
      <NewsSection initialItems={content.newsItems} />
      <DiscoverSection initialItems={content.exploreItems} />
      <EventsSection initialItems={content.eventItems} />
      <PlacesSection initialItems={content.placeItems} initialFilters={content.placeFilters} />
      <PharmacySection initialItems={content.pharmacyItems} />
      <InstagramSection initialItems={content.instagramItems} />
      <TvSection initialItems={content.videoItems} />
    </main>
  );
}
