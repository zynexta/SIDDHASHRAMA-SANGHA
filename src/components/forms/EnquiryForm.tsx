"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { MessageCircle, Info } from "lucide-react";
import { EnquiryType } from "@/types";
import { approvedMedicines } from "@/data/medicines";
import { courses } from "@/data/courses";
import {
  buildWhatsAppUrl,
  formatEnquiryWhatsAppMessage,
} from "@/lib/whatsapp";

const ENQUIRY_TYPES: {
  value: EnquiryType;
  shortLabel: string;
  key: string;
}[] = [
  {
    value: "Traditional Medicine Product Enquiry",
    shortLabel: "Medicine Product",
    key: "medicine",
  },
  {
    value: "Course Admission Enquiry",
    shortLabel: "Course Admission",
    key: "course",
  },
  {
    value: "Advanced Practical Training Enquiry",
    shortLabel: "Practical Training",
    key: "practical",
  },
  {
    value: "Institutional and Professional Enquiry",
    shortLabel: "Institutional",
    key: "institutional",
  },
  {
    value: "General Communication",
    shortLabel: "General",
    key: "general",
  },
];

export function EnquiryForm() {
  const searchParams = useSearchParams();
  const [enquiryType, setEnquiryType] = useState<EnquiryType>(() => {
    const typeParam = searchParams.get("type");
    const matched = ENQUIRY_TYPES.find((t) => t.key === typeParam);
    return matched ? matched.value : "Traditional Medicine Product Enquiry";
  });
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subjectName, setSubjectName] = useState(
    () => searchParams.get("item") ?? ""
  );
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [preparedNotice, setPreparedNotice] = useState(false);

  const showMedicineSelect =
    enquiryType === "Traditional Medicine Product Enquiry";
  const showCourseSelect =
    enquiryType === "Course Admission Enquiry" ||
    enquiryType === "Advanced Practical Training Enquiry";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!phone.trim() || phone.trim().length < 8) {
      setError("Please enter a valid phone or WhatsApp number.");
      return;
    }
    if (!message.trim()) {
      setError("Please enter your enquiry message.");
      return;
    }
    if (!consent) {
      setError(
        "Please acknowledge that your enquiry will be prepared for WhatsApp."
      );
      return;
    }

    const formatted = formatEnquiryWhatsAppMessage({
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
      enquiryType,
      subjectName: subjectName.trim() || undefined,
      message: message.trim(),
    });

    const url = buildWhatsAppUrl(formatted);
    setPreparedNotice(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="border border-gold/25 bg-white p-6 sm:p-10">
      {/* Enquiry Type Tabs */}
      <div className="mb-8">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark">
          Select Enquiry Type
        </p>
        <div
          role="tablist"
          aria-label="Enquiry Type"
          className="flex flex-wrap gap-2"
        >
          {ENQUIRY_TYPES.map((type) => {
            const active = enquiryType === type.value;
            return (
              <button
                key={type.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setEnquiryType(type.value);
                  setSubjectName("");
                  setPreparedNotice(false);
                }}
                className={`border px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  active
                    ? "border-forest bg-forest text-ivory"
                    : "border-gold/30 bg-ivory/60 text-charcoal hover:border-forest"
                }`}
              >
                {type.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="fullName"
              className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-forest"
            >
              Full Name <span className="text-gold-dark">*</span>
            </label>
            <input
              id="fullName"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your full name"
              className="w-full border border-gold/30 bg-ivory/40 px-4 py-3 text-sm text-charcoal focus:border-forest focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="phone"
              className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-forest"
            >
              Phone / WhatsApp Number <span className="text-gold-dark">*</span>
            </label>
            <input
              id="phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 ..."
              className="w-full border border-gold/30 bg-ivory/40 px-4 py-3 text-sm text-charcoal focus:border-forest focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-forest"
            >
              Email (Optional)
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full border border-gold/30 bg-ivory/40 px-4 py-3 text-sm text-charcoal focus:border-forest focus:outline-none"
            />
          </div>

          {(showMedicineSelect || showCourseSelect) && (
            <div>
              <label
                htmlFor="subjectName"
                className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-forest"
              >
                {showMedicineSelect
                  ? "Approved Preparation Name"
                  : "Course / Programme Name"}
              </label>
              <select
                id="subjectName"
                value={subjectName}
                onChange={(e) => setSubjectName(e.target.value)}
                className="w-full border border-gold/30 bg-ivory/40 px-4 py-3 text-sm text-charcoal focus:border-forest focus:outline-none"
              >
                <option value="">
                  {showMedicineSelect
                    ? "Select a preparation (optional)"
                    : "Select a programme (optional)"}
                </option>
                {showMedicineSelect &&
                  approvedMedicines.map((m) => (
                    <option key={m.id} value={m.name}>
                      {m.name}
                    </option>
                  ))}
                {showCourseSelect &&
                  courses.map((c) => (
                    <option key={c.id} value={c.title}>
                      {c.title}
                    </option>
                  ))}
              </select>
            </div>
          )}
        </div>

        <div>
          <label
            htmlFor="message"
            className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-forest"
          >
            Message <span className="text-gold-dark">*</span>
          </label>
          <textarea
            id="message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Please mention any specific preparation, course, eligibility background, or question..."
            className="w-full border border-gold/30 bg-ivory/40 px-4 py-3 text-sm text-charcoal focus:border-forest focus:outline-none"
          />
        </div>

        <div className="flex items-start gap-3">
          <input
            id="consent"
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-1 h-4 w-4 accent-forest"
          />
          <label htmlFor="consent" className="text-xs leading-relaxed text-charcoal/80">
            I understand that clicking below will prepare my enquiry as a
            formatted WhatsApp message, and I will send it directly through
            WhatsApp to Siddhashrama Sangha.
          </label>
        </div>

        {error && (
          <p role="alert" className="text-sm font-medium text-red-700">
            {error}
          </p>
        )}

        {preparedNotice && (
          <div className="flex items-start gap-3 border border-gold/40 bg-sand/60 p-4 text-xs leading-relaxed text-forest">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
            <p>
              Your enquiry has been prepared for WhatsApp. Please complete
              sending the message in the WhatsApp window that opened.
            </p>
          </div>
        )}

        <button
          type="submit"
          className="inline-flex items-center gap-2.5 border border-forest bg-forest px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-forest-light"
        >
          <MessageCircle className="h-4 w-4 text-gold" aria-hidden="true" />
          <span>Send Enquiry via WhatsApp</span>
        </button>
      </form>
    </div>
  );
}

