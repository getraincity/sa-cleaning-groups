import { discountPhotos } from "@/content/discount-photos";
import type { Post } from "@/content/blog";

/**
 * One post per discount on /discounts (client feedback doc, 2026-11-29: "each can be its own
 * section and can lead to a blog post"). Newest first.
 *
 * Rules: no amounts (the client's rule: visitors mention the discount and get a better
 * price), no invented facts, and only claims the site already makes (docs/HANDOFF.md, §5).
 * TO CONFIRM: written by us, so the copy and the dates need the client's review.
 */

const howToAsk = (who: string) => [
  `Tell us you're ${who} when you book online, send the contact form or call.`,
  "Let us know what you'd like cleaned and roughly how big the space is.",
  "We'll confirm the details and send you a quote with your better price.",
];

export const discountPosts: Post[] = [
  {
    slug: "senior-cleaning-discount-vancouver",
    title: "Senior Discount on House Cleaning in Vancouver",
    excerpt:
      "A clean, comfortable home shouldn't be hard work. How our senior discount works, what we can help with, and how to ask for it.",
    category: "Home Cleaning",
    date: "2026-11-29",
    image: discountPhotos.seniors,
    imageAlt: discountPhotos.seniors.alt,
    body: [
      {
        type: "p",
        text: "Keeping a home clean takes time and energy, and some jobs get harder every year: scrubbing a tub, reaching the tops of cupboards, carrying a vacuum up the stairs. Our senior discount is our way of making regular help at home easier to say yes to.",
      },
      { type: "h2", text: "Who the senior discount is for" },
      {
        type: "p",
        text: "It's for our senior customers across Greater Vancouver. It also applies when a family member books a clean for a parent or grandparent: just tell us who the clean is for.",
      },
      { type: "h2", text: "What we can help with" },
      {
        type: "list",
        items: [
          "Regular home cleaning, so the kitchen, bathrooms and floors stay fresh between visits",
          "A [deep clean](/deep-cleaning) to reset the whole home, including baseboards and inside the oven and fridge",
          "A [move-out clean](/move-out-cleaning) when downsizing or moving into a new home",
          "Hourly cleaning from $130+ (3-hour minimum), so you can choose the jobs that matter most",
        ],
      },
      {
        type: "tip",
        title: "Peace of mind",
        text: "S&A Cleaning Group is fully licensed and insured, and every member of our team completes a criminal and background check before employment. We use eco-friendly, pet-friendly products.",
      },
      { type: "h2", text: "How to ask for it" },
      {
        type: "checklist",
        title: "Three easy steps",
        items: howToAsk("a senior, or booking for one"),
      },
      {
        type: "p",
        text: "See every offer on our [Discounts & Promotions](/discounts) page, or [ask for your quote](/contact-us?topic=discount#message).",
      },
    ],
  },
  {
    slug: "military-veteran-cleaning-discount-vancouver",
    title: "Military & Veteran Discount on Cleaning in Vancouver",
    excerpt:
      "A thank-you to serving members and veterans: a better price on home cleaning, deep cleans and move-out cleans across Greater Vancouver.",
    category: "Home Cleaning",
    date: "2026-11-29",
    image: discountPhotos.military,
    imageAlt: discountPhotos.military.alt,
    body: [
      {
        type: "p",
        text: "Our military and veteran discount is a simple thank-you for your service. Whether you're settling into a new posting, getting ready for a move or just want a cleaner home, mention it when you get in touch and we'll take care of the rest.",
      },
      { type: "h2", text: "Who it's for" },
      {
        type: "p",
        text: "Serving members of the Canadian Armed Forces and veterans, for homes across Greater Vancouver.",
      },
      { type: "h2", text: "Cleans it works with" },
      {
        type: "list",
        items: [
          "[Move-out and move-in cleaning](/move-out-cleaning), for a posting or a new home",
          "[Deep cleaning](/deep-cleaning), for a top-to-bottom reset",
          "Regular [home cleaning](/home-cleaning) plans and hourly cleaning",
        ],
      },
      { type: "h2", text: "How to ask for it" },
      { type: "checklist", title: "Three easy steps", items: howToAsk("serving or a veteran") },
      {
        type: "p",
        text: "See every offer on our [Discounts & Promotions](/discounts) page, or [ask for your quote](/contact-us?topic=discount#message).",
      },
    ],
  },
  {
    slug: "student-cleaning-discount-vancouver",
    title: "Student Discount on Move-Out and Home Cleaning in Vancouver",
    excerpt:
      "Moving out of a rental or sharing a place? How our student discount works for move-out cleans, shared homes and condos.",
    category: "Home Cleaning",
    date: "2026-11-29",
    image: discountPhotos.students,
    imageAlt: discountPhotos.students.alt,
    body: [
      {
        type: "p",
        text: "End of term usually means exams, packing and handing back the keys, all in the same week. Our student discount is for college and university students who'd rather not spend their last days in a rental scrubbing an oven.",
      },
      { type: "h2", text: "When students book us" },
      {
        type: "list",
        items: [
          "A [move-out clean](/move-out-cleaning) at the end of a lease, with inside cabinets, closets and appliances",
          "A [deep clean](/deep-cleaning) of a shared house or condo, to reset the kitchen and bathrooms",
          "A move-in clean before unpacking in a new place",
        ],
      },
      {
        type: "tip",
        title: "Sharing with roommates?",
        text: "One person can book for the whole place. Tell us how many bedrooms and bathrooms there are and we'll quote for the home.",
      },
      {
        type: "p",
        text: "For what to check before you hand back the keys, read our guide to [move-out cleaning and your deposit](/blog/move-out-cleaning-damage-deposit-bc).",
      },
      { type: "h2", text: "How to ask for it" },
      { type: "checklist", title: "Three easy steps", items: howToAsk("a student") },
      {
        type: "p",
        text: "See every offer on our [Discounts & Promotions](/discounts) page, or [ask for your quote](/contact-us?topic=discount#message).",
      },
    ],
  },
  {
    slug: "first-responder-healthcare-cleaning-discount-vancouver",
    title: "Cleaning Discount for First Responders & Healthcare Workers",
    excerpt:
      "Firefighters, police, paramedics, nurses and care staff look after everyone else. Here's how we can look after your home, at a better price.",
    category: "Home Cleaning",
    date: "2026-11-29",
    image: discountPhotos.firstResponders,
    imageAlt: discountPhotos.firstResponders.alt,
    body: [
      {
        type: "p",
        text: "Long shifts, nights and weekends don't leave much time for housework. Our discount for first responders and healthcare workers is a thank-you for the work you do, and a way to come home to a clean space.",
      },
      { type: "h2", text: "Who it's for" },
      {
        type: "p",
        text: "Firefighters, police officers, paramedics, nurses and care staff, for homes across Greater Vancouver.",
      },
      { type: "h2", text: "What we can take off your list" },
      {
        type: "list",
        items: [
          "Regular [home cleaning](/home-cleaning), so the basics are always done",
          "A [deep clean](/deep-cleaning) when the house needs a full reset",
          "Hourly cleaning from $130+ (3-hour minimum), for the jobs you choose",
        ],
      },
      {
        type: "tip",
        title: "Working shifts?",
        text: "Tell us the days that suit you when you ask for a quote and we'll plan the visit around them.",
      },
      { type: "h2", text: "How to ask for it" },
      {
        type: "checklist",
        title: "Three easy steps",
        items: howToAsk("a first responder or healthcare worker"),
      },
      {
        type: "p",
        text: "See every offer on our [Discounts & Promotions](/discounts) page, or [ask for your quote](/contact-us?topic=discount#message).",
      },
    ],
  },
  {
    slug: "cleaning-bundle-discount-vancouver",
    title: "Bundle and Save: Booking More Than One Cleaning Service",
    excerpt:
      "Pair a deep clean with add-ons, or a move-out with a move-in, and we'll price the bundle for you. Here's how bundles work.",
    category: "Home Cleaning",
    date: "2026-11-29",
    image: discountPhotos.bundles,
    imageAlt: discountPhotos.bundles.alt,
    body: [
      {
        type: "p",
        text: "Some jobs naturally go together. When you book more than one service at once, we can plan the work as a single job, and we'll price the bundle for you.",
      },
      { type: "h2", text: "Bundles our customers book" },
      {
        type: "list",
        items: [
          "A [move-out clean](/move-out-cleaning) at the old place and a move-in clean at the new one",
          "A [deep clean](/deep-cleaning) with add-ons from our [Home Cleaning](/home-cleaning) page",
          "A [post-construction clean](/post-construction-cleaning) after a renovation, then regular cleaning",
          "A deep clean to start, then a recurring home cleaning plan",
        ],
      },
      { type: "h2", text: "How to ask for it" },
      {
        type: "checklist",
        title: "Three easy steps",
        items: [
          "Tell us which services you'd like together when you book, send the contact form or call.",
          "Let us know the addresses, dates and roughly how big each space is.",
          "We'll put the bundle together and send you a quote with your better price.",
        ],
      },
      {
        type: "p",
        text: "See every offer on our [Discounts & Promotions](/discounts) page, or [ask for your quote](/contact-us?topic=discount#message).",
      },
    ],
  },
  {
    slug: "friends-family-referral-cleaning-discount",
    title: "Friends & Family: A Better Price When Someone Sends You Our Way",
    excerpt:
      "Heard about us from someone you know, or booking a clean for a loved one? Here's how our friends and family discount works.",
    category: "Home Cleaning",
    date: "2026-11-29",
    image: discountPhotos.friends,
    imageAlt: discountPhotos.friends.alt,
    body: [
      {
        type: "p",
        text: "Most of our new customers hear about us from someone they know. Our friends and family discount is our way of saying thank you for that trust.",
      },
      { type: "h2", text: "When it applies" },
      {
        type: "list",
        items: [
          "A friend, neighbour or family member referred you to S&A Cleaning Group",
          "You're booking a clean for someone else: a parent, a grandparent or a family member who's moving",
        ],
      },
      {
        type: "tip",
        title: "A thoughtful gift",
        text: "A clean home makes a great gift, for a new parent, a busy family member or someone settling into a new place. Tell us who it's for and we'll arrange the details.",
      },
      { type: "h2", text: "How to ask for it" },
      {
        type: "checklist",
        title: "Three easy steps",
        items: [
          "Tell us who referred you, or who you're booking for, when you book, send the contact form or call.",
          "Let us know what you'd like cleaned and roughly how big the space is.",
          "We'll confirm the details and send you a quote with your better price.",
        ],
      },
      {
        type: "p",
        text: "See every offer on our [Discounts & Promotions](/discounts) page, or [ask for your quote](/contact-us?topic=discount#message).",
      },
    ],
  },
  {
    slug: "recurring-cleaning-discount-vancouver",
    title: "Repeat & Recurring Customers: A Better Price on Regular Cleans",
    excerpt:
      "Booking weekly, bi-weekly or monthly cleans? How our recurring customer discount works and how to set up your plan.",
    category: "Home Cleaning",
    date: "2026-11-29",
    image: discountPhotos.recurring,
    imageAlt: discountPhotos.recurring.alt,
    body: [
      {
        type: "p",
        text: "A home that's cleaned regularly never gets far from fresh, and it's quicker to keep clean each visit. If you book with us again and again, we'd like to say thank you with a better price.",
      },
      { type: "h2", text: "Who it's for" },
      {
        type: "list",
        items: [
          "Customers on a weekly, bi-weekly or monthly home cleaning plan",
          "Customers who come back to us for repeat deep cleans or seasonal resets",
        ],
      },
      { type: "h2", text: "Our plans" },
      {
        type: "p",
        text: "Our monthly home cleaning plans are Silver, Gold and Diamond, each with its own room-by-room checklist. See them, and what each includes, on our [Home Cleaning](/home-cleaning) page.",
      },
      {
        type: "tip",
        title: "Start with a deep clean",
        text: "Many customers start with a [deep clean](/deep-cleaning), then keep it that way with regular visits.",
      },
      { type: "h2", text: "How to ask for it" },
      { type: "checklist", title: "Three easy steps", items: howToAsk("a regular customer") },
      {
        type: "p",
        text: "See every offer on our [Discounts & Promotions](/discounts) page, or [ask for your quote](/contact-us?topic=discount#message).",
      },
    ],
  },
];
