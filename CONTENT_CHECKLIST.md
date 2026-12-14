# Content checklist: Study in Australia page

For the Lumos Global content, compliance and management team. Everything here needs an answer or a sign-off before the page goes live.

- Items under **1** and **2** block launch.
- "To be confirmed" tags on the page are the gaps in section 2. They disappear once the real value is added.
- Most values live in one file: `lib/site-config.ts`.

## 1. Decide first

- [ ] **Scholarship figure.** The page shows "95%+ students received a scholarship". On lumosglobal.com.au that line appears only in the **United Kingdom** block. The site's own counter, also shown on its current Australia page, says **75% "Students Enjoying Scholarship"**. Choose one figure you can prove, or remove it. (`achievements` in `lib/site-config.ts`)
- [ ] **20,000+ students guided.** Supplied by Lumos on 14 Dec 2026. The live homepage still says 12,000+, so update it to match and keep evidence for the figure. It appears twice: in the hero and in Our Achievements.
- [ ] **100% free counselling and application processing.** Confirm it is true for Australia and write the terms (see section 2). The card currently says "Terms to be confirmed".
- [ ] **Enquiry form connection.** Add your CRM or automation address as `ENQUIRY_WEBHOOK_URL`. Until then nobody's details are sent, and the form says so.

## 2. Missing information

| Needed | Where it shows now |
|---|---|
| [ ] Review date and reviewer | "Last reviewed" notice in the hero |
| [ ] Banani office address | Offices card |
| [ ] Dhanmondi office address | Offices card |
| [ ] Phone number and opening hours | Not shown until supplied |
| [ ] WhatsApp number | Uses the WhatsApp link from the live site; confirm it is right |
| [ ] Consent wording for the form | Beside the tick box |
| [ ] How enquiry details are used (privacy wording) | Under the form button |
| [ ] Health examination and biometrics costs | One-off costs table |
| [ ] Booking page address, if you have one | Buttons go to the enquiry form for now |
| [ ] Who replies to enquiries, by which channel, how quickly | Not stated on the page |
| [ ] Lumos's own application steps and timelines | Not stated on the page |
| [ ] Services, study levels and fields covered for Australia | General wording from the document is used |
| [ ] Whether staff are registered migration agents, or who you refer to | General legal wording from the document is used |
| [ ] Terms of the free service and how it is funded | Not stated on the page |
| [ ] Institutions with a current agreement, with CRICOS codes | List is hidden until supplied |
| [ ] Student testimonials with written consent | Not shown |

## 3. Facts marked VERIFY in the content document

The document's wording is on the page. The markers were removed from view. These have **not** been independently checked while building the page. The hero also says official figures "were checked ... in December 2026", so that statement is only true once this list is done.

**Entry and English**
- [ ] TEQSA and ASQA role wording
- [ ] Academic entry and qualification equivalence depend on the provider
- [ ] Every English score against LIN 25/090, including packaged scores for IELTS General Training
- [ ] How long results stay valid, and the secure test centre rule

**Money**
- [ ] Financial capacity amount, AUD 29,710, and the AUD 87,856 income alternative
- [ ] Student visa charge, AUD 2,500
- [ ] Cost of Living Calculator "last updated in November 2023"
- [ ] Exchange rate: the page asks visitors for their bank's rate instead of showing one. Confirm you are happy with that.
- [ ] Australia Awards eligibility and round dates

**Visa**
- [ ] Bangladesh evidence level and the evidence required
- [ ] Media reports of closer scrutiny of Bangladeshi applications (keep the sources and dates)
- [ ] Health and character requirements
- [ ] Whether Ministerial Direction 115 and the National Planning Level still apply for 2027
- [ ] The 2 October 2026 rule changes
- [ ] Home Affairs student visa page opens and matches the text
- [ ] Processing-times page address and current times

**After study and agents**
- [ ] Subclass 485 stay periods, regional extensions and English requirement
- [ ] How study gaps are treated
- [ ] Whether providers require an authorised agent

**Lumos**
- [ ] Banani and Dhanmondi office locations
- [ ] The list of services
- [ ] Free counselling and application processing

## 4. Wording added while building (not in your document)

- [ ] Google title: "Study in Australia from Bangladesh: Courses, Costs & Visa | Lumos Global"
- [ ] Google description: "Plan your study in Australia from Bangladesh: choose a CRICOS course, check entry and English scores, budget in AUD and taka, and apply step by step."
- [ ] Top Cities section: intro, ten city descriptions and their tags. "Preferred by Students" comes from your design reference; there is no data behind it.
- [ ] Our Achievements section: card labels and notes
- [ ] Small labels above section headings, such as "Find your fit", and the work-hours labels "No cap" and "No limit"
- [ ] Form fields and answer options, plus the form's success and error messages
- [ ] Budget calculator: the optional buffer field

## 5. Photos

- [ ] Hero and campus photos come from the Lumos website. Confirm you have the rights to use them here.
- [ ] All ten city photos are cropped from originals at least 4,000 pixels wide on Wikimedia Commons, under CC BY or CC BY-SA licences. Keep the "Photo credits" in the footer, or replace the photos with your own.
