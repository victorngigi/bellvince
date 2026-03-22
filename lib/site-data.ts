import type { LucideIcon } from "lucide-react";
import {
  BedDouble,
  Boxes,
  BriefcaseBusiness,
  Building2,
  CircleDollarSign,
  Clock3,
  Headset,
  Megaphone,
  Wrench,
  Zap
} from "lucide-react";

export interface NavLink {
  href: string;
  label: string;
}

export interface FeatureItem {
  title: string;
  icon: LucideIcon;
}

export const companyName = "Bellvince Supplies Limited";

export const footerText =
  "Bellvince Supplies Limited. P.O. Box 50281-00200 Nairobi. Certificate of Incorporation No. PVT-6LUK336V. Registered Private Limited Company.";

export const navLinks: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/quote", label: "Request a Quote" }
];

export const whyChooseUs: FeatureItem[] = [
  {
    title: "Reliable and timely service",
    icon: Clock3
  },
  {
    title: "Competitive pricing",
    icon: CircleDollarSign
  },
  {
    title: "Wide range of quality products",
    icon: Boxes
  },
  {
    title: "Professional and responsive support",
    icon: Headset
  }
];

export const serviceCategories: FeatureItem[] = [
  {
    title: "Hospital linen and medical supplies",
    icon: BedDouble
  },
  {
    title: "Building and construction materials",
    icon: Building2
  },
  {
    title: "Office furniture and equipment, Stationery",
    icon: BriefcaseBusiness
  },
  {
    title:
      "Branded marketing materials and signages (mugs, t-shirts, umbrellas, banners, flyers)",
    icon: Megaphone
  },
  {
    title: "Hardware and electrical items",
    icon: Wrench
  },
  {
    title: "Generators and pumps",
    icon: Zap
  }
];

export const quoteCategories = serviceCategories.map((category) => category.title);

export const values = [
  "To supply affordable and quality products.",
  "To ensure business ethics in the community.",
  "To establish and maintain smooth relations with all our customers.",
  "To provide on time and reliable solutions.",
  "To become a benchmark in both construction and supply industry."
];

