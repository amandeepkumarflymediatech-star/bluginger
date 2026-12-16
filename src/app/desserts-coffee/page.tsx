import { JsonLd } from "@/components/JsonLd";
import { MenuPageHero, MenuSectionsBrowser } from "@/components/MenuComponents";
import { DESSERTS_COFFEE_SECTIONS } from "@/data/menus";
import { buildDynamicPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildDynamicPageMetadata("/desserts-coffee");
}

export default function DessertsCoffeePage() {
  return (
    <>
      <JsonLd route="/desserts-coffee" />
      <MenuPageHero
        title="Desserts & Coffee"
        subtitle="Homemade Mango & Pistachio Kulfi, warm Gulab Jamun, Rasmalai, Gajjar Halwa, Authentic Masala Chai, and Barista Coffee."
        pdfHref="/media/2026/12/dessert-21-1.pdf"
        pdfLabel="Download Desserts Menu PDF"
      />
      <MenuSectionsBrowser
        sections={DESSERTS_COFFEE_SECTIONS}
        showSearch={false}
        showDietaryFilter={false}
      />
    </>
  );
}
