import Image from "next/image";
import { SparklesIcon } from "@/components/ui/icons";
import { OurWorkLink } from "@/components/ui/our-work-link";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader, sectionSpacing } from "@/components/ui/section-header";
import type { SitePhoto } from "@/content/job-photos";
import { cn } from "@/lib/utils";

export type BeforeAfterItem = {
  /** A before | after photo pair, built side by side (scripts/photos, mode "pair"). */
  image: SitePhoto;
  title: string;
};

/**
 * Before & after gallery (client feedback, 2026-11-29: Deep Cleaning and Move-Out need
 * before & after pictures). Each photo is a before | after pair with labels on each half.
 */
export function BeforeAfterGallery({
  title,
  description,
  items,
  className,
}: {
  title: string;
  description: string;
  items: BeforeAfterItem[];
  className?: string;
}) {
  return (
    <section className={cn("px-5", sectionSpacing.y, className)}>
      <div className="mx-auto max-w-[1240px]">
        <SectionHeader
          align="center"
          eyebrow={{ icon: <SparklesIcon />, label: "Before & after" }}
          title={title}
          description={description}
        />
        <ul className="mt-12 mb-0 grid list-none grid-cols-3 gap-6 pl-0 max-lg:grid-cols-2 max-sm:grid-cols-1">
          {items.map((item, index) => (
            <li key={item.title}>
              <Reveal delay={(index % 3) * 100}>
                <figure className="m-0">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-[#f7f5f4]">
                    <Image
                      src={item.image}
                      alt={item.image.alt}
                      fill
                      sizes="(max-width: 479px) 100vw, (max-width: 991px) 50vw, 400px"
                      className="object-cover"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-black/65 px-3 py-1 font-text text-[11px] font-semibold tracking-[0.12em] text-white uppercase">
                      Before
                    </span>
                    <span className="absolute top-3 left-[calc(50%+12px)] rounded-full bg-brand px-3 py-1 font-text text-[11px] font-semibold tracking-[0.12em] text-white uppercase">
                      After
                    </span>
                  </div>
                  <figcaption className="mt-4 font-heading text-[17px] leading-6 text-ink-soft">
                    {item.title}
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
        <OurWorkLink className="mt-12" />
      </div>
    </section>
  );
}
