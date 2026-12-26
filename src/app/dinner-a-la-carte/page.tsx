import { JsonLd } from "@/components/JsonLd";
import { MenuPageHero, MenuSectionsBrowser } from "@/components/MenuComponents";
import { DINNER_MENU_SECTIONS } from "@/data/menus";
import { buildDynamicPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildDynamicPageMetadata("/dinner-a-la-carte");
}

export default function DinnerALaCartePage() {
  return (
    <>
      <JsonLd route="/dinner-a-la-carte" />
      <MenuPageHero
        title="Dinner À La Carte"
        subtitle="Street food chaat, flame-grilled tandoori dishes, Desi Chinese, chef's special curries, biryanis, fresh tandoor breads, and traditional Indian desserts."
      />
      <MenuSectionsBrowser
        sections={DINNER_MENU_SECTIONS}
        showSearch={true}
        showDietaryFilter={true}
      />
    </>
  );
}
