import type { Placeholder } from "@/lib/site-config";

export const costs = {
  title: "What It Costs to Study in Australia from Bangladesh",
  intro:
    "The cost of studying in Australia for international students has four parts: tuition, living costs, one-off costs before you leave, and the exchange rate. Work out each one before you accept an offer.",
  parts: [
    { icon: "graduation", label: "Tuition" },
    { icon: "home", label: "Living costs" },
    { icon: "plane", label: "One-off costs before you leave" },
    { icon: "repeat", label: "The exchange rate" },
  ],
  tuition: {
    title: "Tuition Fees: How to Find Accurate Figures",
    intro:
      "There is no single official fee range. Tuition varies by provider, course and city, and Study Australia directs students to its course search and to providers' websites for exact fees. When you compare fees:",
    tips: [
      "Check whether each fee is per year, per semester or for the whole course, and multiply it over the full course.",
      "Ask how much fees rise each year.",
      "Look for extra costs such as placements.",
    ],
    outro: "Budget from the fee in your offer letter, not from an online average.",
  },
  living: {
    title: "Living Costs and the Visa Financial Capacity Amount",
    paragraphs: [
      "For the student visa, a primary applicant must show **AUD 29,710 a year** for living costs (pro-rated for stays under 12 months), under a legislative instrument in force since 10 May 2024. You must also show funds for travel and course fees. Alternatively, the instrument accepts a parent's or partner's annual income of at least AUD 87,856 where no family members are included in the application.",
      "Treat AUD 29,710 as a minimum, not a budget. Study Australia states that actual living costs vary across Australia and may be much higher. Its [Cost of Living Calculator](https://costofliving.studyaustralia.gov.au) gives approximate figures for comparing cities, last updated in November 2023.",
    ],
  },
  oneOff: {
    title: "One-Off Costs Before You Leave: Visa Charge, OSHC and Travel",
    rows: [
      {
        cost: "Student visa application charge",
        what: "Base charge for a primary applicant from 1 July 2026. Bangladeshi passport holders in standard courses pay the standard rate. The extra AUD 1,500 onshore charge does not apply when you apply from Bangladesh.",
        amount: "AUD 2,500" as string | Placeholder,
      },
      {
        cost: "Overseas Student Health Cover (OSHC)",
        what: "Must be arranged before you apply for the visa and kept for your whole stay. Basic cover usually includes GP visits, some hospital treatment, ambulance and limited medicines. It does not cover dental, optical or physiotherapy.",
        amount: "Get quotes from approved insurers" as string | Placeholder,
      },
      {
        cost: "Health examination and biometrics",
        what: "May be required as part of the visa process",
        amount: { placeholder: "health examination and biometrics costs" } as string | Placeholder,
      },
      {
        cost: "Tuition deposit",
        what: "Any payment needed before your Confirmation of Enrolment is issued",
        amount: "From your offer letter" as string | Placeholder,
      },
      {
        cost: "Travel and set-up",
        what: "Airfare, temporary accommodation, rental bond and household basics",
        amount: "Your own quotes" as string | Placeholder,
      },
    ],
  },
  taka: {
    title: "Turning AUD Costs into a Taka Budget",
    intro:
      "Most families plan in taka. Convert each line at a current rate and add a buffer for exchange-rate movement and bank charges. This table shows the method; it is not a quote.",
    rows: [
      { id: "living", line: "Visa living-cost amount (12 months)", aud: 29710, hint: null },
      { id: "visa", line: "Student visa application charge", aud: 2500, hint: null },
      { id: "tuition", line: "First-year tuition", aud: null, hint: "From your offer letter" },
      { id: "oshc", line: "OSHC", aud: null, hint: "From your quote" },
      { id: "travel", line: "Travel and set-up", aud: null, hint: "Your estimate" },
    ] as { id: string; line: string; aud: number | null; hint: string | null }[],
    outro: "Use your bank's actual rate and repeat the calculation for each year of study.",
  },
};
