export const enquiryTypes = ["College / University", "Training Partner (CRT / EdTech)", "Student", "Other"] as const;

export const interestOptions = [
  "Not sure yet",
  "IRTP – Industry Readiness",
  "Beyond Basics",
  "Super Pack",
  "Company-Specific Training",
  "Development Training Program",
  "Trainers for our CRT programs",
  "Learning platform / test portal",
] as const;

export type ContactPayload = {
  name: string;
  email: string;
  phone: string;
  organization: string;
  type: string;
  interest: string;
  message: string;
  website?: string; // honeypot, must stay empty
};

const limits: Record<keyof Omit<ContactPayload, "website">, number> = {
  name: 100,
  email: 150,
  phone: 20,
  organization: 150,
  type: 60,
  interest: 80,
  message: 3000,
};

export function validateContact(input: unknown):
  | { ok: true; data: ContactPayload }
  | { ok: false; errors: Partial<Record<keyof ContactPayload, string>> } {
  const raw = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;
  const get = (k: string) => (typeof raw[k] === "string" ? (raw[k] as string).trim() : "");
  const data: ContactPayload = {
    name: get("name"),
    email: get("email"),
    phone: get("phone"),
    organization: get("organization"),
    type: get("type"),
    interest: get("interest"),
    message: get("message"),
    website: get("website"),
  };
  const errors: Partial<Record<keyof ContactPayload, string>> = {};
  if (data.name.length < 2) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) errors.email = "Please enter a valid email address.";
  if (!/^[+\d][\d\s-]{7,18}$/.test(data.phone)) errors.phone = "Please enter a valid phone number.";
  if (!enquiryTypes.includes(data.type as (typeof enquiryTypes)[number])) errors.type = "Please choose who you are.";
  if (data.interest && !interestOptions.includes(data.interest as (typeof interestOptions)[number]))
    errors.interest = "Please choose an option.";
  for (const [k, max] of Object.entries(limits)) {
    if (data[k as keyof ContactPayload]!.length > max) errors[k as keyof ContactPayload] = "This is too long.";
  }
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data };
}
