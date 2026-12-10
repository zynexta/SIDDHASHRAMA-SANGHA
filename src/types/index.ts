export type MedicineCategory =
  | "Traditional Herbal Oils — Thailam"
  | "Classical Herbal Powders — Choornam"
  | "Traditional Lehyams"
  | "Siddha Tablets — Mathirai"
  | "Parpams and Bhashmams"
  | "Chendoorams and Sindoorams"
  | "Traditional Melugus"
  | "Specialised Siddha Preparations";

export interface MedicineProduct {
  id: string;
  slug: string;
  name: string;
  category: MedicineCategory | "Pending Classification";
  description: string;
  image: string;
  packInformation: string;
  indicativePrice: string;
  verificationStatus: "approved" | "pending_verification";
  publicationStatus: "published" | "editorial_review";
  regulatoryInformation: string;
  enquiryAllowed: boolean;
}

export type CourseMode = "Online" | "Offline" | "Online and Offline";

export interface CourseProgramme {
  id: number;
  slug: string;
  title: string;
  mode: CourseMode;
  duration: string;
  shortDescription: string;
  overview: string;
  topics: string[];
  eligibility: string;
  practicalInfo: string;
  safetyNote?: string;
  image: string;
}

export type EnquiryType =
  | "Traditional Medicine Product Enquiry"
  | "Course Admission Enquiry"
  | "Advanced Practical Training Enquiry"
  | "Institutional and Professional Enquiry"
  | "General Communication";

