import { siteConfig } from "@/config/site";
import { EnquiryType } from "@/types";

export interface WhatsAppEnquiryPayload {
  fullName: string;
  phone: string;
  email?: string;
  enquiryType: EnquiryType;
  subjectName?: string;
  message: string;
}

export function buildWhatsAppUrl(customMessage?: string): string {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`;
  if (!customMessage) {
    return `${base}?text=${encodeURIComponent(
      "Namaskaram. I would like to connect with Siddhashrama Sangha regarding your traditional preparations and educational programmes."
    )}`;
  }
  return `${base}?text=${encodeURIComponent(customMessage)}`;
}

export function formatEnquiryWhatsAppMessage(
  payload: WhatsAppEnquiryPayload
): string {
  const lines = [
    `*SIDDHASHRAMA SANGHA — ENQUIRY*`,
    ``,
    `*Enquiry Type:* ${payload.enquiryType}`,
    payload.subjectName ? `*Product / Course:* ${payload.subjectName}` : null,
    `*Full Name:* ${payload.fullName}`,
    `*Phone:* ${payload.phone}`,
    payload.email ? `*Email:* ${payload.email}` : null,
    ``,
    `*Message:*`,
    payload.message,
  ].filter((line): line is string => line !== null);

  return lines.join("\n");
}

