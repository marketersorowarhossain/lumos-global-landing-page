export const entry = {
  title: "Entry Requirements for Bangladeshi Applicants",
  intro:
    "There are two separate sets of requirements to study in Australia: your provider's academic and English requirements, and the Australian Government's student visa requirements. Meeting one does not mean you meet the other.",
  academic: {
    title: "Academic Entry from SSC, HSC, A Levels or a Bangladeshi Degree",
    intro:
      "Australian providers assess Bangladeshi qualifications themselves, so entry rules vary by institution and by course. As a general guide:",
    tabs: [
      { id: "bachelor", label: "Bachelor's degree", text: "providers look mainly at HSC results, or A level grades for English-medium students. Some courses have prerequisites, such as mathematics for engineering." },
      { id: "missed", label: "Missed direct entry", text: "a foundation program or diploma can be a recognised route into a bachelor's degree." },
      { id: "master", label: "Master's degree", text: "providers assess your bachelor's degree, the awarding institution and your grades. Ask how they treat a three-year pass degree compared with a four-year honours degree." },
      { id: "research", label: "Research degrees", text: "assessed separately, often after you contact a potential supervisor." },
    ],
    outro: "Always check the provider's course page, because figures quoted elsewhere can be out of date.",
  },
  english: {
    title: "English Test Scores: University Entry vs Student Visa",
    intro:
      "The student visa accepts nine English tests. The minimum scores are set in a legislative instrument (LIN 25/090), which took effect in August 2025:",
    columns: [
      { id: "standard", short: "Standard", label: "Standard visa minimum" },
      { id: "elicos10", short: "10+ weeks ELICOS", label: "With at least 10 weeks of ELICOS, or a foundation or eligible pathway program" },
      { id: "elicos20", short: "20+ weeks ELICOS", label: "With at least 20 weeks of ELICOS" },
    ],
    rows: [
      { test: "IELTS Academic", scores: ["6.0", "5.5", "5.0"] },
      { test: "PTE Academic", scores: ["47", "39", "31"] },
      { test: "TOEFL iBT", scores: ["67", "51", "37"] },
      { test: "LANGUAGECERT Academic", scores: ["61", "54", "46"] },
      { test: "Cambridge C1 Advanced", scores: ["161", null, null] },
      { test: "Michigan English Test (MET)", scores: ["53", "49", "44"] },
      { test: "Occupational English Test (OET)", scores: ["1210", "1090", "1020"] },
      { test: "CELPIP General", scores: ["7", "6", "5"] },
    ] as { test: string; scores: (string | null)[] }[],
    notAvailable: "Not available for this option",
    footnote: "IELTS General Training is also accepted, with a standard minimum of 6.0.",
    points: [
      { label: "Your course may need more.", text: "Providers set their own English scores, which can be higher than the visa minimum, and you must meet both." },
      { label: "No nationality exemption.", text: "Bangladesh is not among the few countries whose passport holders are exempt from giving English evidence." },
      { label: "Test rules apply.", text: "Tests must be taken at a secure test centre, and results are valid only for a limited period." },
    ],
  },
  elicos: {
    title: "Below the Required Score? ELICOS and Pathway Options",
    text: "If your score is close, some providers will package an ELICOS course, a foundation program or a pathway program with your main course. The visa then accepts the lower scores in the table. Weigh the extra time and cost against the cost of a retake.",
  },
  documents: {
    title: "Documents Institutions Commonly Ask For",
    intro: "Each provider sets its own list. Common requests include:",
    items: [
      "passport",
      "SSC and HSC (or O and A level) certificates and mark sheets",
      "bachelor's transcripts, for postgraduate study",
      "an English test result and a CV",
      "any personal statement, references or portfolio the course requires",
    ],
    outro:
      "Keep names and dates consistent across documents, and arrange certified translations where needed. A statement of purpose written for a provider is separate from the visa's Genuine Student questions.",
  },
};
