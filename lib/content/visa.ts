export const visa = {
  title: "Student Visa (Subclass 500): Essentials for Bangladeshi Applicants",
  important:
    "This section is general information drawn from official Australian Government sources. It is not migration advice. The Department of Home Affairs decides every visa application, and no one can guarantee an outcome.",
  intro:
    "The Student visa (subclass 500) is the main visa for international students. For an Australia student visa from Bangladesh, the core rules are the same as for other nationalities. Evidence requirements, the charge tier and the family-member exemptions differ by passport.",
  core: {
    title: "Core Requirements at a Glance",
    items: [
      { icon: "file", label: "Enrolment", text: "a Confirmation of Enrolment for a CRICOS-registered course, still valid when the decision is made. Your main course sets the English and financial evidence needed." },
      { icon: "message", label: "Genuine Student requirement", text: "answers to targeted questions in the application." },
      { icon: "wallet", label: "Financial capacity", text: "funds for living costs, course fees and travel." },
      { icon: "languages", label: "English", text: "the visa minimum for your test, unless an exemption applies." },
      { icon: "heart", label: "Health cover", text: "OSHC arranged before you apply and kept for your whole stay." },
      { icon: "shield", label: "Health and character", text: "you must meet the health and character requirements." },
      { icon: "hand", label: "Welfare", text: "an approved welfare arrangement if you are under 18." },
    ],
    outro: "The online Document Checklist Tool from Home Affairs lists what to supply for your circumstances.",
  },
  gs: {
    title: "The Genuine Student Requirement in Plain Language",
    intro:
      "For applications lodged on or after 23 March 2024, the Genuine Student (GS) requirement replaced the Genuine Temporary Entrant (GTE) requirement. Instead of a 300-word statement, the application asks targeted questions about:",
    items: [
      "your current circumstances (ties to family, community and employment, and your economic situation)",
      "why you chose your course and Australia",
      "how the course will benefit you",
      "any previous study in Australia",
      "why you are applying, if you hold another visa",
      "anything else relevant",
    ],
    outro:
      "Your answers give context for your documents, so keep them specific, truthful and consistent. The declaration also asks you to confirm two things: that you will follow your visa conditions, and that you understand only a limited number of graduates will be eligible for post-study pathways to permanent migration.",
  },
  evidence: {
    title: "Evidence Levels and Why Preparation Matters",
    text: "The documents you must submit can depend on your passport country and your provider, so check the Document Checklist Tool. The decision maker will understand your case more easily if your academic records are consistent, your financial documents are clear, your course fits your background and your GS answers are honest.",
  },
  changes: {
    title: "Rule Changes in 2025–2026 to Know About",
    items: [
      { date: "7 August 2025", text: "a new list of accepted English tests and minimum scores (LIN 25/090), shown in the [table above](#english-scores)." },
      { date: "14 November 2025", text: "Ministerial Direction 115 began prioritising offshore applications for providers that keep new enrolments within their allocation under the National Planning Level, which is 295,000 new overseas student commencements for 2026. As a result, processing can differ between providers." },
      { date: "1 July 2026", text: "the student visa base charge rose from AUD 2,000 to AUD 2,500, and the subclass 485 charge rose from AUD 4,600 to AUD 5,750." },
      {
        date: "2 October 2026",
        tag: "Family members",
        text: "family members generally can no longer be included in first or further student visa applications.",
        sub: [
          "Exemptions cover doctoral students, Pacific and ASEAN nationals, holders of fully funded foreign-government scholarships, and DFAT- or Defence-sponsored students.",
          "Bangladeshi coursework students therefore generally cannot include a spouse or children unless another exemption applies.",
          "Family members cannot be added after a visa is granted.",
          "Applications lodged before 2 October 2026 are assessed under the earlier rules.",
        ],
      },
      { date: "2 October 2026", tag: "Applying in Australia", text: "most temporary visa holders, including most current student visa holders, can no longer apply for a student visa while in Australia. Limited exemptions apply." },
      { date: "13 November 2026", text: "family members of subclass 485 applicants must apply at the same time as the main applicant." },
      { date: "28 November 2026", text: "an extra AUD 1,500 charge applies to student, temporary graduate and some other visa applications lodged inside Australia." },
    ] as { date: string; tag?: string; text: string; sub?: string[] }[],
  },
  who: {
    title: "Who Decides Your Visa and Where to Check",
    intro:
      "Home Affairs decides every student visa application, and providers decide admission. No education agent can make or guarantee either decision. Check the official sources before you lodge:",
    sources: [
      { org: "Department of Home Affairs", label: "Student visa (subclass 500)", href: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500" },
      { org: "Study Australia (Australian Government)", label: "Student visa (subclass 500) guide", href: "https://www.studyaustralia.gov.au/en/plan-your-move/your-guide-to-visas/student-visa-subclass-500" },
      { org: "Federal Register of Legislation", label: "English test instrument", href: "https://www.legislation.gov.au/F2025L00906/latest/versions" },
      { org: "Federal Register of Legislation", label: "Financial capacity instrument", href: "https://www.legislation.gov.au/F2019L01366/versions" },
    ],
  },
};
