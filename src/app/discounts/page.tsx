import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/sections/cta-band";
import { JsonLd } from "@/components/seo/json-ld";
import { ArrowRightIcon, CheckIcon, GiftIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader, sectionSpacing } from "@/components/ui/section-header";
import { discountPhotos } from "@/content/discount-photos";
import { discounts } from "@/content/discounts";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/schema";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Cleaning Discounts & Promotions",
  path: "/discounts",
  description:
    "Discounts on home cleaning in Vancouver for seniors, military, students, first responders, healthcare workers, bundles, friends and family, and recurring customers.",
});

const quoteHref = "/contact-us?topic=discount#message";

const steps = [
  "Tell us which discount applies when you book or ask for a quote.",
  "We confirm the details with you and put together your quote.",
  "You get a better price on your clean.",
];

/** Under About in the menu (client feedback doc, 2026-11-22). No amounts, on purpose. */
export default function DiscountsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "About Us", path: "/about-us" },
          { name: "Discounts & Promotions", path: "/discounts" },
        ])}
      />

      {/* Hero over a photo of a senior at home (feedback doc, 2026-11-29: "smthg like we help
          elderly or seniors"). The people sit right of centre, so keep them in frame on phones. */}
      <section className="relative isolate overflow-hidden px-5 pt-[120px] pb-[96px] max-md:pt-[88px] max-md:pb-[64px]">
        <Image
          src={discountPhotos.hero}
          alt=""
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="-z-20 object-cover object-[62%_center]"
        />
        <div className="absolute inset-0 -z-10 bg-[#0000008c]" />
        <div className="mx-auto max-w-[1000px]">
          <SectionHeader
            as="h1"
            align="center"
            tone="dark"
            eyebrow={{ icon: <GiftIcon />, label: "Discounts & promotions" }}
            title="A Better Price, Just for Asking"
            description="We like to say thank you. If one of these applies to you, tell us when you book or ask for a quote, and we'll offer you a better price."
          />
          <nav aria-label="Discounts" className="mt-9">
            <ul className="m-0 flex list-none flex-wrap justify-center gap-2 p-0">
              {discounts.map(({ id, title }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="inline-flex min-h-[40px] items-center rounded-full bg-white/95 px-4 font-text text-[14px] leading-5 font-medium text-ink-soft transition-colors hover:bg-brand hover:text-white"
                  >
                    {title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* One section per discount, each leading to its blog post (feedback doc, 2026-11-29). */}
      {discounts.map(({ id, title, who, text, points, Icon, post, image }, index) => {
        const flip = index % 2 === 1;
        return (
          <section
            key={id}
            id={id}
            className={cn(
              "scroll-mt-[90px] px-5",
              sectionSpacing.y,
              index % 2 === 1 && "bg-[#f7f5f4]",
            )}
          >
            <div className="mx-auto grid max-w-[1240px] grid-cols-2 items-center gap-16 max-lg:grid-cols-1 max-lg:gap-8">
              <Reveal className={cn(flip && "lg:order-2")}>
                <Link
                  href={`/blog/${post}`}
                  className="group relative block aspect-[16/10] overflow-hidden rounded-3xl"
                  aria-label={`Read more about the ${title} discount`}
                >
                  <Image
                    src={image}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 991px) 100vw, 600px"
                    className="object-cover photo-calm transition-transform duration-700 ease-out-quart group-hover:scale-105"
                  />
                </Link>
              </Reveal>
              <div>
                <span className="flex size-12 items-center justify-center rounded-xl bg-brand-tint text-[24px] text-brand">
                  <Icon />
                </span>
                <p className="mt-5 mb-1 font-text text-[13px] leading-5 font-semibold tracking-[0.02em] text-brand">
                  {who}
                </p>
                <h2 className="my-0 font-heading text-[36px] leading-[44px] text-ink-soft max-md:text-[30px] max-md:leading-[38px]">
                  {title}
                </h2>
                <p className="mt-4 mb-0 font-text text-[16px] leading-[26px] text-muted">{text}</p>
                <ul className="mt-6 mb-0 grid list-none gap-3 pl-0">
                  {points.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-3 font-text text-[15px] text-ink-soft"
                    >
                      <span className="flex size-6 min-w-6 items-center justify-center rounded-md bg-brand-tint text-[14px] text-brand">
                        <CheckIcon />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3 max-sm:flex-col">
                  <Link
                    href={`/blog/${post}`}
                    className="group/cta inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-[14px] font-text text-[16px] font-medium text-white no-underline transition-colors hover:bg-brand-alt"
                  >
                    Read more
                    <ArrowRightIcon className="size-[18px] transition-transform group-hover/cta:translate-x-1" />
                  </Link>
                  <Link
                    href={quoteHref}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-charcoal/20 px-6 py-[14px] font-text text-[16px] font-medium text-charcoal no-underline transition-colors hover:bg-charcoal hover:text-white"
                  >
                    Ask for this discount
                  </Link>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      <section className={cn("px-5", sectionSpacing.y)}>
        <div className="mx-auto max-w-[1240px] rounded-3xl bg-[#1c1c1e] px-10 py-10 max-sm:px-6">
          <h2 className="mt-0 mb-6 font-heading text-[26px] leading-8 text-white">How it works</h2>
          <ol className="m-0 grid list-none grid-cols-3 gap-6 p-0 max-md:grid-cols-1">
            {steps.map((step, index) => (
              <li key={step} className="flex gap-4">
                <span className="flex size-9 min-w-9 items-center justify-center rounded-full bg-brand font-heading text-[15px] font-bold text-white">
                  {index + 1}
                </span>
                <span className="pt-1.5 font-text text-[15px] leading-6 text-white/80">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        eyebrow="Discounts & promotions"
        title="Ask About Your Better Price"
        text="Tell us which discount applies and what you'd like cleaned. We'll get back to you with a quote."
        primary={{ label: "Ask for a quote", href: quoteHref }}
        secondary={{ label: `Call ${siteConfig.phone}`, href: siteConfig.phoneHref }}
      />
    </>
  );
}
