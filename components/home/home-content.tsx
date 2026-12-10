import { CAROUSEL_GALLERY_ITEMS } from "@/lib/gallery";
import { NewsUpdatesSection } from "@/components/home/news-room";
import { newsServerQueryOptions } from "@/lib/news/news.queries";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import {
  AboutSection,
  ClientLogoSlider,
  CTASection,
  EmergencyAwarenessSection,
  ProductShowcaseSection,
  QualityPolicySection,
} from "./sections";
import { Hero } from "./hero";
import { ImageCarousel } from "./image-carousel";

const title =
  "Instant Shield Security Ltd | Security, Protection & Technical Services";
const description =
  "Nigerian security, protection, procurement, project management and engineering company serving government, corporate and institutional clients.";

export default async function HomeContent() {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery(newsServerQueryOptions());
  return (
    <>
      <Hero />
      <ClientLogoSlider />
      <AboutSection />
      <ProductShowcaseSection />
      <QualityPolicySection />
      <ImageCarousel items={CAROUSEL_GALLERY_ITEMS} />
      <EmergencyAwarenessSection />
      <HydrationBoundary state={dehydrate(queryClient)}>
        <NewsUpdatesSection />
      </HydrationBoundary>
      <CTASection />
    </>
  );
}
