import type { StaticImageData } from "next/image";
import type { SitePhoto } from "@/content/job-photos";

import heroSeniorsImg from "@/assets/images/discounts/hero-seniors.webp";
import seniorsImg from "@/assets/images/discounts/seniors.webp";
import militaryImg from "@/assets/images/discounts/military-veterans.webp";
import studentsImg from "@/assets/images/discounts/students.webp";
import firstRespondersImg from "@/assets/images/discounts/first-responders.webp";
import bundlesImg from "@/assets/images/discounts/bundles-moving.webp";
import friendsImg from "@/assets/images/discounts/friends-family.webp";
import recurringImg from "@/assets/images/discounts/recurring-planner.webp";

const photo = (image: StaticImageData, alt: string): SitePhoto => ({ ...image, alt });

/**
 * Who each discount is for: the Discounts page hero and sections, and the covers of the seven
 * discount posts (src/content/blog-discounts.ts). The client (WhatsApp, 2026-11-30 and
 * 2026-12-03): "for blog and discounts and promo the pics should match the words", "on military
 * it has to show military people", "on students has to show students in university".
 *
 * These are photos of people and things, not cleaning photos, so they come from Unsplash
 * (Unsplash License, no credit required), like the neighbourhood scenery and the lemons. The
 * job photos they replace moved to /our-work. Each file's Unsplash page and photographer is
 * logged in assets-incoming/SOURCES.md. Already sized (no optimizer): hero 2400x1033, the
 * rest 1600x1000. TO REPLACE with the client's own photos if they send any.
 */
export const discountPhotos = {
  hero: photo(
    heroSeniorsImg,
    "A young woman and a senior woman laughing together on a sofa at home, looking at a tablet",
  ),
  seniors: photo(seniorsImg, "A smiling woman sitting beside a laughing senior woman at home"),
  military: photo(
    militaryImg,
    "Canadian veterans in berets, wearing their medals and poppies at a Remembrance Day parade",
  ),
  students: photo(studentsImg, "University students smiling at their desks in a lecture hall"),
  firstResponders: photo(
    firstRespondersImg,
    "A firefighter getting into his gear at the fire hall, with turnout coats hanging behind him",
  ),
  bundles: photo(
    bundlesImg,
    "A couple on moving day, carrying a big cardboard box and a potted plant into their new home",
  ),
  friends: photo(friendsImg, "Three generations of a family sharing a meal around the table"),
  recurring: photo(
    recurringImg,
    "An open monthly planner on a table, with a pen and a sticky note",
  ),
} satisfies Record<string, SitePhoto>;
