export const siteConfig = {
  name: "SIDDHASHRAMA SANGHA",
  shortName: "Siddhashrama Sangha",
  descriptor:
    "Traditional Siddha Knowledge • Ancient Alchemy • Rare Medicines • Yogic Wisdom",
  positioning:
    "A Centre for Traditional Siddha Pharmaceutical Knowledge, Alchemy and Advanced Learning.",
  tagline:
    "Traditional Wisdom. Disciplined Learning. Responsible Knowledge Transmission.",
  address: {
    line1: "7/819, Govindapuram,",
    line2: "Muthalamada,",
    line3: "Palakkad, Kerala, India.",
    short: "Govindapuram, Palakkad, Kerala",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Govindapuram+Muthalamada+Palakkad+Kerala+India",
  },
  phone: "+91 7356565369",
  whatsappNumber: "917356565369",
  domain:
    process.env.NEXT_PUBLIC_SITE_URL || "https://siddhashrama-sangha.vercel.app", // Configurable production domain
  academy: {
    name: "Academy of Alchemists Foundation",
    location: "Thrissur, Kerala",
    // Set to verified URL when confirmed by client; null hides external link button
    verifiedWebsiteUrl: null as string | null,
  },
};

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
}

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Medicines", href: "/medicines" },
  { label: "Courses", href: "/courses" },
  {
    label: "Our Heritage",
    href: "/siddha-alchemy",
    children: [
      {
        label: "Siddha Alchemy",
        href: "/siddha-alchemy",
        description: "Rasavata Vidyas & classical pharmaceutical texts",
      },
      {
        label: "Yoga & Spiritual Heritage",
        href: "/yoga-spirituality",
        description: "Inner discipline, Vasi Yogam & Sara Yogam",
      },
      {
        label: "Academy of Alchemists",
        href: "/academy",
        description: "Institutional education & research collaboration",
      },
    ],
  },
  { label: "Contact", href: "/contact" },
];

