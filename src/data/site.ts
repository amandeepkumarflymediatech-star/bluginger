export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://durable-springgreen-hummingbird-38.hostingersite.com";

export const BOOKING_URL =
  "https://bookings.nowbookit.com/?accountid=792fe260-5d75-47e7-800b-df422eb39a9b";

export const ORDER_ONLINE_URL =
  "https://orderonline-bluginger.twirll.com/order-online/menu";

export const TAKEAWAY_NEXTORDER_URL =
  "https://blu-ginger-indian-restaurant.nextorder.com/";

export const GIFT_CARDS_URL =
  "https://giftcards.nowbookit.com/cards/card-selection?accountid=792fe260-5d75-47e7-800b-df422eb39a9b&venueid=11709&theme=light&accent=0,149,135";

export const GOOGLE_MAPS_URL =
  "https://www.google.com/maps?q=Blu+Ginger+Canberra";

export const GOOGLE_MAPS_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3257.164343631846!2d149.13197!3d-35.27704000000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b164d666ef14d49%3A0x49b4c85840aef95!2sBlu%20Ginger%20Indian%20Restaurant!5e0!3m2!1sen!2sin!4v1796646463566!5m2!1sen!2sin";

export interface OpeningHourEntry {
  day: string;
  hours: string;
  holidayLabel?: string;
  note?: string;
}

export const OPENING_HOURS: OpeningHourEntry[] = [
  { day: "Monday", hours: "12–3 PM, 5–10 PM" },
  { day: "Tuesday", hours: "12–3 PM, 5–10 PM" },
  { day: "Wednesday", hours: "12–3 PM, 5–10 PM" },
  {
    day: "Thursday",
    holidayLabel: "Christmas Eve",
    hours: "12–3 PM, 5–10 PM",
    note: "Hours might differ",
  },
  {
    day: "Friday",
    holidayLabel: "Christmas Day",
    hours: "12–10:30 PM",
    note: "Hours might differ",
  },
  {
    day: "Saturday",
    holidayLabel: "Boxing Day",
    hours: "12–10:30 PM",
    note: "Hours might differ",
  },
  { day: "Sunday", hours: "12–10 PM" },
];

export const SITE_INFO = {
  name: "Blu Ginger Indian Restaurant",
  shortName: "Blu Ginger",
  logo: "/media/2026/12/logo.webp",
  floatingOrderBadge:
    "/media/2026/12/Gemini_Generated_Image_uasue3uasue3uasu-Photoroom.png",
  address: "2/5-21 Genge Street, Canberra City ACT 2600",
  hours:
    "Lunch: 12 PM – 3 PM (All Days) | Mon–Thu: 12–3 PM, 5–10 PM | Fri–Sat: 12–10:30 PM | Sun: 12–10 PM",
  hoursShort:
    "Lunch: 12 PM – 3 PM (All Days) · Mon–Thu: 12–3 PM, 5–10 PM · Fri–Sat: 12–10:30 PM · Sun: 12–10 PM",
  phone: "(02) 6247 2228",
  phoneHref: "tel:+61262472228",
  email: "contactus@bluginger.com.au",
  emailHref: "mailto:contactus@bluginger.com.au",
  socials: [
    {
      name: "Facebook",
      href: "https://www.facebook.com/blugingerindianrestaurant/",
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/blugingercanberra/",
    },
    {
      name: "TikTok",
      href: "https://www.tiktok.com/@bluginger0?_r=1&_t=ZS-9BV44Auaa9q",
    },
    {
      name: "Google Maps",
      href: GOOGLE_MAPS_URL,
    },
  ],
} as const;

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
  children?: { label: string; href: string }[];
}

export const HEADER_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  {
    label: "Our Menu",
    href: "/our-menu",
    children: [
      { label: "Dinner À La Carte", href: "/dinner-a-la-carte" },
      { label: "Lunch Specials", href: "/lunch-specials" },
      { label: "Wine, Cocktails & Drinks", href: "/wine-cocktails-drinks" },
      { label: "Banquet Menu", href: "/banquet-menu" },
      { label: "Desserts & Coffee", href: "/desserts-coffee" },
    ],
  },
  { label: "Blog", href: "/blog" },
  { label: "Gifts Cards", href: GIFT_CARDS_URL, external: true },
  { label: "Contact Us", href: "/contact-us" },
];

export const FOOTER_NAV = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Our Menu", href: "/our-menu" },
  { label: "Blog", href: "/blog" },
  { label: "Book a Table", href: "/book-a-table" },
  { label: "Gift Card", href: GIFT_CARDS_URL, external: true },
  { label: "Contact Us", href: "/contact-us" },
];

export const PDF_MENUS = [
  {
    title: "Dinner À La Carte PDF",
    href: "/media/2026/12/a-la-carte-12.pdf",
    route: "/dinner-a-la-carte",
  },
  {
    title: "Lunch Specials PDF",
    href: "/media/2026/12/lunch-19-1.pdf",
    route: "/lunch-specials",
  },
  {
    title: "Wine & Drinks List PDF",
    href: "/media/2026/12/wine-list-20-1.pdf",
    route: "/wine-cocktails-drinks",
  },
  {
    title: "Desserts & Coffee PDF",
    href: "/media/2026/12/dessert-21-1.pdf",
    route: "/desserts-coffee",
  },
];
