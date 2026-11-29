import Image from "next/image";
import Link from "next/link";
import { BookingCta } from "@/components/sections/booking-cta";
import { PageHero } from "@/components/sections/page-hero";
import {
  ArrowRightIcon,
  HeartIcon,
  LeafIcon,
  SparklesIcon,
  SprayIcon,
} from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader, sectionSpacing } from "@/components/ui/section-header";
import productsLineup from "@/assets/images/products/products-lineup-hero.jpg";
import { productCategories, type ProductBrand, type ProductCategory } from "@/content/products";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "Products We Trust",
  path: "/products-we-trust",
  description:
    "The eco-friendly cleaning products and equipment S&A Cleaning Group uses in Vancouver homes and workplaces.",
});

const iconFor: Record<ProductCategory["icon"], typeof LeafIcon> = {
  spray: SprayIcon,
  leaf: LeafIcon,
  tools: SparklesIcon,
};

const values = [
  {
    Icon: LeafIcon,
    title: "Eco-friendly",
    text: "Natural, low-chemical products chosen to protect our planet.",
  },
  {
    Icon: HeartIcon,
    title: "Pet-friendly",
    text: "Safe around your furry family members and your kids.",
  },
  {
    Icon: SparklesIcon,
    title: "Tough on grime",
    text: "Proven products that cut grease, soap scum and everyday dirt.",
  },
];

function initials(name: string) {
  return name
    .replace(/[^A-Za-z ]/g, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

function hostname(href: string) {
  return new URL(href).hostname.replace(/^www\./, "");
}

function BrandCard({ brand }: { brand: ProductBrand }) {
  const body = (
    <>
      <span className="relative mb-5 block aspect-[4/3] overflow-hidden rounded-[14px] bg-white ring-1 ring-black/[0.06]">
        {brand.image ? (
          <Image
            src={brand.image}
            alt={brand.imageAlt ?? brand.name}
            fill
            sizes="(max-width: 767px) 100vw, (max-width: 991px) 50vw, 25vw"
            className={brand.imageFit === "cover" ? "object-cover" : "object-contain p-3"}
          />
        ) : (
          // No product picture yet: the brand's initials keep the cards in line.
          <span
            aria-hidden
            className="absolute inset-0 flex items-center justify-center bg-brand-wash font-heading text-[40px] font-bold tracking-[2px] text-brand"
          >
            {initials(brand.name)}
          </span>
        )}
      </span>
      <h3 className="my-0 font-heading text-[18px] leading-6 text-ink-soft">{brand.name}</h3>
      <p className="mt-4 mb-0 font-text text-[14px] leading-[22px] text-muted">{brand.text}</p>
      {brand.href && (
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 font-text text-[14px] font-semibold text-brand">
          Visit {hostname(brand.href)}
          <ArrowRightIcon className="size-4 -rotate-45 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      )}
    </>
  );
  const cardClass =
    "group flex h-full flex-col rounded-[20px] bg-white p-6 no-underline ring-1 ring-black/[0.06] transition-shadow duration-300 hover:shadow-[0_20px_40px_-20px_rgba(0,0,0,0.25)]";
  return brand.href ? (
    <a
      href={brand.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${brand.name} (opens their website)`}
      className={cardClass}
    >
      {body}
    </a>
  ) : (
    <div className={cardClass}>{body}</div>
  );
}

export default function ProductsWeTrustPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "About Us", path: "/about-us" },
          { name: "Products We Trust", path: "/products-we-trust" },
        ])}
      />
      <PageHero
        image={productsLineup}
        overlayClassName="bg-[#000000a6]"
        tagline="Good results start with good products."
        title="Products We Trust"
        description="The brands and tools our team relies on in homes and workplaces across Vancouver."
      />

      {/* Values. */}
      <section className={cn("px-5", sectionSpacing.y)}>
        <div className="mx-auto max-w-[1240px]">
          <SectionHeader
            align="center"
            eyebrow={{ icon: <LeafIcon />, label: "What we look for" }}
            title="Brands We Love"
            description="Every product we bring into your home or workplace is chosen with care: effective on dirt, gentle on people, pets and the planet."
          />
          <div className="mt-12 grid grid-cols-3 gap-5 max-lg:grid-cols-1">
            {values.map(({ Icon, title, text }, index) => (
              <Reveal
                key={title}
                delay={index * 100}
                className="flex gap-4 rounded-[20px] bg-[#f7f5f4] p-6"
              >
                <span className="flex size-12 min-w-12 items-center justify-center rounded-xl bg-brand-tint text-[24px] text-brand">
                  <Icon />
                </span>
                <span>
                  <strong className="block font-heading text-[18px] leading-6 text-ink-soft">
                    {title}
                  </strong>
                  <span className="font-text text-[14px] leading-[22px] text-muted">{text}</span>
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* One section per group (client feedback, 2026-11-29): Products We Use, Chemicals We
          Love, Tools & Equipment. Brand cards only, no section photos. */}
      {productCategories.map((category, index) => {
        const Icon = iconFor[category.icon];
        return (
          <section
            key={category.id}
            id={category.id}
            className={cn("scroll-mt-6 px-5", sectionSpacing.y, index % 2 === 0 && "bg-[#f7f5f4]")}
          >
            <div className="mx-auto max-w-[1240px]">
              <SectionHeader
                align="center"
                eyebrow={{ icon: <Icon />, label: category.label }}
                title={category.title}
                description={category.description}
              />
              <ul
                className={cn(
                  "mt-12 mb-0 grid list-none gap-5 pl-0 max-sm:grid-cols-1",
                  // Rows always fill: four across (two on tablets), or three across for six.
                  category.brands.length % 4 === 0
                    ? "grid-cols-4 max-lg:grid-cols-2"
                    : "grid-cols-3 max-md:grid-cols-2",
                )}
              >
                {category.brands.map((brand, i) => (
                  <li key={brand.name}>
                    <Reveal delay={(i % 4) * 90} className="h-full">
                      <BrandCard brand={brand} />
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      {/* Link across to the partners on the About page. */}
      <section className="px-5 pb-[96px] max-md:pb-16">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-6 rounded-3xl bg-[#1c1c1e] px-10 py-9 max-md:flex-col max-md:items-start max-sm:px-6">
          <div>
            <p className="mb-2 font-heading text-[24px] leading-8 font-bold text-white">
              Trusted Trades &amp; Local Partners
            </p>
            <p className="mb-0 font-text text-[15px] leading-6 text-white/70">
              Meet the local businesses we work alongside.
            </p>
          </div>
          <Link
            href="/about-us#partners"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-brand px-6 py-[14px] font-text text-[16px] font-medium text-white no-underline transition-colors hover:bg-brand-alt"
          >
            See our partners
            <ArrowRightIcon className="size-[18px]" />
          </Link>
        </div>
      </section>

      <BookingCta />
    </>
  );
}
