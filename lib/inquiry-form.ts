export const INQUIRY_EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MESSAGE_MIN_LENGTH = 10;

export type InquiryFormFields = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

export function isInquiryFormValid(form: InquiryFormFields): boolean {
  return (
    form.name.trim().length >= 2 &&
    INQUIRY_EMAIL_RE.test(form.email.trim()) &&
    /^\d{10}$/.test(form.phone.trim()) &&
    form.message.trim().length >= MESSAGE_MIN_LENGTH
  );
}

export function getInquiryFormErrors(
  form: InquiryFormFields
): Partial<Record<keyof InquiryFormFields, string>> {
  const next: Partial<Record<keyof InquiryFormFields, string>> = {};

  if (form.name.trim().length < 2) {
    next.name = "Please enter your name (at least 2 characters).";
  }
  if (!INQUIRY_EMAIL_RE.test(form.email.trim())) {
    next.email = "Please enter a valid email address.";
  }
  if (!/^\d{10}$/.test(form.phone.trim())) {
    next.phone = "Please enter a valid 10-digit phone number.";
  }
  if (form.message.trim().length < MESSAGE_MIN_LENGTH) {
    next.message = `Please enter a message (at least ${MESSAGE_MIN_LENGTH} characters).`;
  }

  return next;
}

export function getMessageLengthHint(message: string): string {
  const length = message.trim().length;
  if (length >= MESSAGE_MIN_LENGTH) {
    return `${length} characters`;
  }
  const remaining = MESSAGE_MIN_LENGTH - length;
  return `Minimum ${MESSAGE_MIN_LENGTH} characters (${length}/${MESSAGE_MIN_LENGTH} — ${remaining} more needed)`;
}
