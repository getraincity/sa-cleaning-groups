import type { ComponentType, SVGProps } from "react";
import { discountPhotos } from "@/content/discount-photos";
import type { SitePhoto } from "@/content/job-photos";
import {
  CalendarIcon,
  GiftIcon,
  HeartIcon,
  RepeatIcon,
  ShieldCheckIcon,
  StethoscopeIcon,
  UsersIcon,
} from "@/components/ui/icons";

export type Discount = {
  id: string;
  title: string;
  /** Who it's for, in a few words. */
  who: string;
  text: string;
  /** What the discount works with, as short points. */
  points: string[];
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  /** The blog post that explains it (src/content/blog-discounts.ts); its cover is the photo. */
  post: string;
  image: SitePhoto;
};

/**
 * Discounts & promotions (client feedback doc, 2026-11-22). The client asked for these groups
 * and said not to show amounts: visitors tell us which applies and we offer a better price.
 * Don't add percentages or dollar figures unless the client gives them.
 * Feedback doc (2026-11-29): each discount is its own section and leads to a blog post.
 */
export const discounts: Discount[] = [
  {
    id: "seniors",
    title: "Seniors",
    who: "For our senior customers",
    text: "A clean, comfortable home shouldn't be hard work. Let us know when you book and we'll offer you a better price.",
    points: [
      "Regular home cleaning and hourly visits",
      "Deep cleans and downsizing move-outs",
      "Family members can book on your behalf",
    ],
    Icon: HeartIcon,
    post: "senior-cleaning-discount-vancouver",
    image: discountPhotos.seniors,
  },
  {
    id: "military",
    title: "Military & Veterans",
    who: "For serving members and veterans",
    text: "A thank-you for your service. Mention it when you get in touch and we'll take care of the rest.",
    points: [
      "Serving members and veterans",
      "Move-out and move-in cleans for a posting",
      "Deep cleans and regular home cleaning",
    ],
    Icon: ShieldCheckIcon,
    post: "military-veteran-cleaning-discount-vancouver",
    image: discountPhotos.military,
  },
  {
    id: "students",
    title: "Students",
    who: "For college and university students",
    text: "Moving out of a rental or sharing a place? Tell us you're a student and we'll find you a better price.",
    points: [
      "Move-out cleans at the end of a lease",
      "Shared houses and condos",
      "Move-in cleans before you unpack",
    ],
    Icon: CalendarIcon,
    post: "student-cleaning-discount-vancouver",
    image: discountPhotos.students,
  },
  {
    id: "first-responders",
    title: "First Responders & Healthcare Workers",
    who: "For firefighters, police, paramedics, nurses and care staff",
    text: "You look after everyone else. Let us look after your home, at a better price.",
    points: [
      "Firefighters, police and paramedics",
      "Nurses and care staff",
      "Visits planned around your shifts",
    ],
    Icon: StethoscopeIcon,
    post: "first-responder-healthcare-cleaning-discount-vancouver",
    image: discountPhotos.firstResponders,
  },
  {
    id: "bundles",
    title: "Bundles",
    who: "When you book more than one service",
    text: "Pair a deep clean with add-ons, or a move-out with a move-in, and we'll price the bundle for you.",
    points: [
      "Move-out at the old place, move-in at the new",
      "A deep clean with add-ons",
      "A deep clean, then a recurring plan",
    ],
    Icon: GiftIcon,
    post: "cleaning-bundle-discount-vancouver",
    image: discountPhotos.bundles,
  },
  {
    id: "friends-family",
    title: "Friends & Family",
    who: "When someone you know sends you our way",
    text: "Tell us who referred you, or who you're booking for, and we'll offer you a better price.",
    points: [
      "Referred by a friend, neighbour or relative",
      "Booking a clean for a loved one",
      "A clean home as a gift",
    ],
    Icon: UsersIcon,
    post: "friends-family-referral-cleaning-discount",
    image: discountPhotos.friends,
  },
  {
    id: "recurring",
    title: "Repeat & Recurring Customers",
    who: "For weekly, bi-weekly and monthly cleans",
    text: "Booking regular cleans with us? Ask about a better price when you set up your plan.",
    points: [
      "Weekly, bi-weekly and monthly plans",
      "Repeat deep cleans and seasonal resets",
      "Silver, Gold and Diamond plans",
    ],
    Icon: RepeatIcon,
    post: "recurring-cleaning-discount-vancouver",
    image: discountPhotos.recurring,
  },
];
