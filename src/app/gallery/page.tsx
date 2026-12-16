import { JsonLd } from "@/components/JsonLd";
import { GalleryGrid } from "@/components/GalleryGrid";
import { GALLERY_IMAGES } from "@/data/pages";
import { buildDynamicPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildDynamicPageMetadata("/gallery");
}

export default function GalleryPage() {
  return (
    <>
      <JsonLd route="/gallery" />
      <section className="border-b border-white/10 bg-gradient-to-b from-[#111] to-black px-4 py-16 text-center md:py-20">
        <div className="mx-auto max-w-[900px]">
          <p className="text-[15px] font-semibold uppercase text-[#F6A704] md:text-[20px]">
            Blu Ginger Canberra
          </p>
          <h1 className="mt-2 text-[25px] font-semibold text-white md:text-[30px]">
            Photo Gallery
          </h1>
          <p className="mt-3 text-[16px] font-normal text-white">
            A visual taste of our authentic Indian curries, flame-grilled
            tandoori platters, street food chaats, and warm Canberra City dining room.
          </p>
        </div>
      </section>

      <section className="bg-black px-4 py-14">
        <div className="mx-auto max-w-[1140px]">
          <GalleryGrid images={GALLERY_IMAGES} />
        </div>
      </section>
    </>
  );
}
