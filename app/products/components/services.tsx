import { CTASection, ProductShowcaseSection } from "@/components/home/sections";
import { PageHeader } from "@/components/primitives";

const ServicesPage = () => {
  return (
    <>
      <PageHeader
        eyebrow="Products & Equipment"
        title="Comprehensive Solutions for Government & Enterprise"
        intro="Explore key supply categories. Final product selection, materials and specifications are confirmed against each client requirement."
      />
      <ProductShowcaseSection catalog />
      <CTASection
        title="Looking for a specific product specification?"
        body="Share the category, intended use and required specification with our team to begin a supply discussion."
      />
    </>
  );
};

export default ServicesPage;
