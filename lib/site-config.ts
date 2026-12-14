/**
 * One place for everything your team may need to change before launch:
 * contact details, achievement numbers, links and placeholders.
 *
 * Anything set to a `Placeholder` shows on the page as a dashed "To be confirmed" tag,
 * so missing information is never hidden or invented. See CONTENT_CHECKLIST.md.
 */

export type Placeholder = { placeholder: string };
export const isPlaceholder = (v: unknown): v is Placeholder =>
  typeof v === "object" && v !== null && "placeholder" in v;

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://lumosglobal.com.au").replace(/\/$/, "");

/** Builds a link to another page on the main Lumos website. */
export const siteLink = (path: string) => `${siteUrl}${path}`;

export const pagePath = "/destinations/study-in-australia";

/** Where every "Book a Consultation" button goes. Replace with a booking URL when you have one. */
export const bookingHref = "#enquiry";

export const lastReviewed: string | Placeholder = { placeholder: "Review date and reviewer" };

/**
 * Achievement figures (decision A, 12 Dec 2026): taken from the live lumosglobal.com.au homepage.
 * Students guided was changed from 12,000 to 20,000 by the client (14 Dec 2026).
 * VERIFY with management before launch.
 */
export const achievements = [
  { value: 20000, suffix: "+", label: "Students guided", note: "Students Lumos Global has helped plan their study abroad", icon: "users" },
  { value: 95, prefix: "", suffix: "%+", label: "Students received a scholarship", note: "As stated on the Lumos Global website", icon: "award" },
  { value: 2, suffix: "", label: "Counselling offices in Dhaka", note: "Banani and Dhanmondi", icon: "building" },
  { value: 100, suffix: "%", label: "Free counselling & application processing", note: "Terms to be confirmed", icon: "badge" },
] as const;

export const contact = {
  whatsappHref: "https://admin.lumosglobal.com.au/call-to-whatsapp.php",
  phone: { placeholder: "Phone number" } as string | Placeholder,
  hours: { placeholder: "Opening hours" } as string | Placeholder,
  offices: [
    { name: "Banani office", area: "Banani, Dhaka", address: { placeholder: "Banani office address" } as string | Placeholder },
    { name: "Dhanmondi office", area: "Dhanmondi, Dhaka", address: { placeholder: "Dhanmondi office address" } as string | Placeholder },
  ],
  globalOfficesHref: siteLink("/global-offices"),
  privacyHref: siteLink("/privacy-policy"),
};

/** Shown under the enquiry form. The content document marks the real wording as MISSING. */
export const privacyNotice: string | Placeholder = { placeholder: "How Lumos uses enquiry details (consent and privacy wording)" };
export const consentLabel: string | Placeholder = {
  placeholder: "Consent wording, e.g. permission for Lumos Global to contact you about this enquiry",
};

/** Australian institutions with current written agreements. Leave empty until confirmed: the list stays hidden. */
export const partnerInstitutions: { name: string; cricosCode: string }[] = [];

export const mainNav = [
  { label: "About Us", href: siteLink("/about-us") },
  { label: "Destinations", href: siteLink("/destinations") },
  { label: "Services", href: siteLink("/services") },
  { label: "Scholarships", href: siteLink("/scholarships") },
  { label: "Career", href: siteLink("/career") },
  { label: "Global Offices", href: siteLink("/global-offices") },
];

export const footerColumns = [
  {
    title: "Useful Links",
    links: [
      { label: "Blogs", href: siteLink("/blogs") },
      { label: "Events", href: siteLink("/events") },
      { label: "Contact Us", href: siteLink("/global-offices") },
    ],
  },
  {
    title: "Countries",
    links: [
      { label: "Study in Australia", href: siteLink("/destinations/study-in-australia") },
      { label: "Study in Malaysia", href: siteLink("/destinations/study-in-malaysia") },
      { label: "Our Partners", href: siteLink("/destinations") },
    ],
  },
  {
    title: "Courses",
    links: [
      { label: "Business Studies", href: siteLink("/business-studies") },
      { label: "Engineering", href: siteLink("/engineering") },
      { label: "Information & Technology", href: siteLink("/information-and-technology") },
      { label: "View All Courses", href: siteLink("/view-all-courses") },
    ],
  },
];

export const legalLinks = [
  { label: "Terms of Use", href: siteLink("/terms-of-use") },
  { label: "Privacy Policy", href: siteLink("/privacy-policy") },
  { label: "Code of Conduct", href: siteLink("/pdf/code-of-conduct-march-2022.pdf") },
];

export const socials = [
  { label: "Facebook", href: "https://www.facebook.com/lumosglobalbd" },
  { label: "Instagram", href: "https://www.instagram.com/lumos_global_bd/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/lumos-global-bangladesh/" },
  { label: "YouTube", href: "https://www.youtube.com/@LumosGlobalstudyabroadservices" },
];

export const oshcHref = "https://oshc.io/quotes";

/** Licence credits for photos not owned by Lumos Global (these licences require attribution). */
export const photoCredits = [
  { subject: "Brisbane", author: "John from Redcliffe, Australia", source: "https://commons.wikimedia.org/wiki/File:Brisbane_Story_Bridge_at_Dusk%3D_(24149816842).jpg", license: "CC BY-SA 2.0" },
  { subject: "Gold Coast", author: "chillmimi", source: "https://commons.wikimedia.org/wiki/File:Surfers_Paradise,_QLD_skyline.jpg", license: "CC BY 2.0" },
  { subject: "Newcastle", author: "scevdog", source: "https://commons.wikimedia.org/wiki/File:Nobbys_Beach_Newcastle_NSW.jpg", license: "CC BY 2.0" },
  { subject: "Sydney", author: "Benh LIEU SONG", source: "https://commons.wikimedia.org/wiki/File:Sydney_Opera_House_and_Harbour_Bridge_Dusk_(2)_2019-06-21.jpg", license: "CC BY-SA 4.0" },
  { subject: "Wollongong", author: "Alex Proimos", source: "https://commons.wikimedia.org/wiki/File:The_Wollongong_Lighthouses_(6748333735).jpg", license: "CC BY 2.0" },
  { subject: "Canberra", author: "Thennicke", source: "https://commons.wikimedia.org/wiki/File:Parliament_House_at_dusk,_Canberra_ACT.jpg", license: "CC BY-SA 4.0" },
  { subject: "Melbourne", author: "DXR", source: "https://commons.wikimedia.org/wiki/File:Melbourne_CBD_skyline,_south_view_20230221_1.jpg", license: "CC BY-SA 4.0" },
  { subject: "Hobart", author: "The 3B's", source: "https://commons.wikimedia.org/wiki/File:3B%27s_Hobart_golden_hour_2018.jpg", license: "CC BY 2.0" },
  { subject: "Adelaide", author: "Yu Chu Chin", source: "https://commons.wikimedia.org/wiki/File:Adelaide_CBD_skyline_across_the_River_Torrens,_July_2026_(028A8463).jpg", license: "CC BY-SA 4.0" },
  { subject: "Perth", author: "Dietmar Rabich", source: "https://commons.wikimedia.org/wiki/File:Perth_(AU),_Elizabeth_Quay_--_2019_--_0331-3.jpg", license: "CC BY-SA 4.0" },
];
