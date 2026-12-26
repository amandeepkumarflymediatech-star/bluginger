import { JsonLd } from "@/components/JsonLd";
import { MenuPageHero, MenuSectionsBrowser } from "@/components/MenuComponents";
import { DRINKS_MENU_SECTIONS } from "@/data/menus";
import { buildDynamicPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildDynamicPageMetadata("/wine-cocktails-drinks");
}

export default function WineCocktailsDrinksPage() {
  return (
    <>
      <JsonLd route="/wine-cocktails-drinks" />
      <MenuPageHero
        title="Wine, Cocktails & Drinks"
        subtitle="Sparkling, white, rosé, The Maharaja red list, cellar treasures, beers, single malts, classic & Desi cocktails, and zero-proof mocktails."
      />
      <MenuSectionsBrowser
        sections={DRINKS_MENU_SECTIONS}
        showSearch={true}
        showDietaryFilter={false}
      />
    </>
  );
}
