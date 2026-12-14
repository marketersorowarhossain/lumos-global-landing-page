/**
 * Enquiry form: field options, and one validation function used by both the browser
 * (instant error messages) and the server (never trust the browser).
 */

export const studyLevels = [
  "English course (ELICOS)",
  "Foundation program",
  "Vocational (VET) certificate or diploma",
  "Bachelor's degree",
  "Master's degree",
  "Doctorate (PhD)",
  "Not sure yet",
];

export const intakes = [
  "Semester 1, 2027 (February/March)",
  "Semester 2, 2027 (July)",
  "Semester 1, 2028 (February/March)",
  "Semester 2, 2028 (July)",
  "Not sure yet",
];

export const englishStatuses = [
  "I have a test result",
  "My test is booked",
  "Planning to take a test",
  "Not sure yet",
];

export const offices = ["Banani office", "Dhanmondi office", "Phone or online"];

export type EnquiryInput = {
  fullName: string;
  phone: string;
  email: string;
  studyLevel: string;
  intake: string;
  field: string;
  englishStatus: string;
  office: string;
  message: string;
  consent: boolean;
  /** Hidden "honeypot" field: real people leave it empty, spam bots fill it in. */
  company?: string;
};

export type EnquiryErrors = Partial<Record<keyof EnquiryInput, string>>;

export const emptyEnquiry: EnquiryInput = {
  fullName: "",
  phone: "",
  email: "",
  studyLevel: "",
  intake: "",
  field: "",
  englishStatus: "",
  office: "",
  message: "",
  consent: false,
  company: "",
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEnquiry(input: EnquiryInput): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const digits = input.phone.replace(/[^\d]/g, "");

  if (input.fullName.trim().length < 2) errors.fullName = "Please enter your full name.";
  if (digits.length < 10 || digits.length > 15) {
    errors.phone = "Please enter a valid mobile number, for example 01712 345678 or +880 1712 345678.";
  }
  if (!EMAIL.test(input.email.trim())) errors.email = "Please enter a valid email address, for example name@example.com.";
  if (!studyLevels.includes(input.studyLevel)) errors.studyLevel = "Please choose the study level you're interested in.";
  if (!intakes.includes(input.intake)) errors.intake = "Please choose your preferred intake.";
  if (input.englishStatus && !englishStatuses.includes(input.englishStatus)) errors.englishStatus = "Please choose an option from the list.";
  if (input.office && !offices.includes(input.office)) errors.office = "Please choose an option from the list.";
  if (input.field.length > 120) errors.field = "Please keep this under 120 characters.";
  if (input.message.length > 2000) errors.message = "Please keep your message under 2,000 characters.";
  if (!input.consent) errors.consent = "Please confirm you agree so a counsellor can contact you.";

  return errors;
}

/** Turns unknown request data into a clean EnquiryInput (trimmed strings, safe lengths). */
export function normaliseEnquiry(data: unknown): EnquiryInput {
  const d = (typeof data === "object" && data !== null ? data : {}) as Record<string, unknown>;
  const str = (k: string, max = 2000) => (typeof d[k] === "string" ? (d[k] as string).trim().slice(0, max + 1) : "");
  return {
    fullName: str("fullName", 120),
    phone: str("phone", 30),
    email: str("email", 200),
    studyLevel: str("studyLevel", 100),
    intake: str("intake", 100),
    field: str("field", 120),
    englishStatus: str("englishStatus", 100),
    office: str("office", 100),
    message: str("message", 2000),
    consent: d.consent === true,
    company: str("company", 200),
  };
}
