import Image, { type StaticImageData } from "next/image";
import teamPhoto from "@/assets/images/team-sa.webp";
import { SectionHeader, sectionSpacing } from "@/components/ui/section-header";
import { HeartIcon } from "@/components/ui/icons";
import { jobs } from "@/content/job-photos";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

type Reason = {
  /** One photo, or two side by side (client feedback, 2026-11-29: one home, one office). */
  images: { src: StaticImageData; alt: string }[];
  title: string;
  text: string;
};

const reasons: Reason[] = [
  {
    // The client's own team photo (feedback doc, 2026-11-29). Nobody in it is named.
    images: [
      {
        src: teamPhoto,
        alt: "Three S&A Cleaning Group team members in black S&A blazers, smiling in a bright kitchen",
      },
    ],
    title: "Our Team",
    text: "Our cleaners are fully trained, insured and background-checked, so you always know who's in your home. Friendly, reliable and proud of their work, they go the extra mile on every visit.",
  },
  {
    images: [{ src: jobs.aboutCrew, alt: jobs.aboutCrew.alt }],
    title: "Our Promise",
    text: "Quality, reliability and professionalism guide every job we take on. We aim to exceed expectations, not just meet them, and our 100% satisfaction guarantee means we're not done until you're happy.",
  },
  {
    // TO REPLACE: the office half with a furnished office from the client.
    images: [
      { src: jobs.aboutHomeHalf, alt: jobs.aboutHomeHalf.alt },
      { src: jobs.aboutOfficeHalf, alt: jobs.aboutOfficeHalf.alt },
    ],
    title: "Homes & Workplaces",
    text: "From condos and family homes to offices, retail spaces and stratas, the same trained team and the same standards look after every space we clean.",
  },
];

/** Three photo cards on a dark band: the team, the promise, the spaces we clean. */
export function WhyChooseUs() {
  return (
    <section className={cn("mt-[96px] bg-[#1c1c1e] px-5 max-md:mt-[64px]", sectionSpacing.y)}>
      <div className="mx-auto max-w-[1440px]">
        <SectionHeader
          align="center"
          tone="dark"
          eyebrow={{ icon: <HeartIcon />, label: "Why S&A" }}
          title="Why Vancouver Chooses S&A"
          description="Real people, real standards and real results, for your home and your business."
        />

        <div className="mt-12 grid grid-cols-3 gap-6 max-lg:grid-cols-2 max-md:grid-cols-1 max-md:gap-10">
          {reasons.map((reason, index) => (
            <Reveal key={reason.title} delay={index * 150} className="group">
              <div className="relative flex aspect-[4/3] gap-1.5 overflow-hidden rounded-[20px]">
                {reason.images.map((image) => (
                  <div key={image.alt} className="relative flex-1 overflow-hidden">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes={
                        reason.images.length > 1
                          ? "(max-width: 767px) 50vw, (max-width: 991px) 25vw, 17vw"
                          : "(max-width: 767px) 100vw, (max-width: 991px) 50vw, 33vw"
                      }
                      className="object-cover object-top transition-transform duration-700 ease-out-quart group-hover:scale-105"
                    />
                  </div>
                ))}
                <span className="absolute top-4 left-4 flex size-10 items-center justify-center rounded-full bg-brand font-heading text-[14px] font-bold text-white">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-6 mb-2 font-heading text-[21px] leading-7 text-white">
                {reason.title}
              </h3>
              <p className="mb-0 font-text text-[15px] leading-[26px] text-white/70">
                {reason.text}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
