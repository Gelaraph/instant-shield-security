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
      <ImageCarousel items={CAROUSEL_GALLERY_ITEMS} />
      <QualityPolicySection />
      <EmergencyAwarenessSection />
      {/* <IndustriesSection /> */}
      {/* <Section tone="dark" className="overflow-hidden">
        <div
          className="diagonal-motif absolute inset-y-0 right-0 w-1/3"
          aria-hidden="true"
        />
        <div className="container-x relative">
          <SectionHeader
            tone="dark"
            eyebrow="Track Record"
            title="Selected Previous Project Experience"
            intro="A record of completed procurement, supply and distribution assignments delivered for public institutions."
          />
          <div className="mt-14">
            <ProjectTimeline />
          </div>
          <div className="mt-12">
            <Link href="/projects" className={btnOutline}>
              View Full Project Record
            </Link>
          </div>
        </div>
      </Section> */}
      <HydrationBoundary state={dehydrate(queryClient)}>
        <NewsUpdatesSection />
      </HydrationBoundary>
      <CTASection />
      {/* <GalleryMosaic /> */}
    </>
  );
}
