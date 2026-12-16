import { JsonLd } from "@/components/JsonLd";
import { DemoTabsView } from "@/components/DemoTabsView";
import { buildDynamicPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildDynamicPageMetadata("/demo");
}

export default function DemoPage() {
  return (
    <>
      <JsonLd route="/demo" />
      <section className="border-b border-white/10 bg-gradient-to-b from-[#111] to-black px-4 py-14 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#F6A704]">
          All-In-One Menu Preview
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-white">
          demo
        </h1>
      </section>
      <DemoTabsView />
    </>
  );
}
