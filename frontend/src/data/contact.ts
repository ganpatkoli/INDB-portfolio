import type { ContactInfo, LiveChat } from "@/types/content";

export const contactInfo: ContactInfo = {
  heading: "Feel Free to Message Us",
  intro:
    "Have a project in mind, a question about our services, or just want to say hello? Send us a message and a member of our team will reply within one business day. We would love to hear about your idea and how we can help bring it to life.",
  email: "indbtechsolutions@gmail.com",
  phone: "+91 75971 70766",
  address: "B1 Rupayatan Apartment, New Palasia, Indore, Madhya Pradesh 452001, India",
  socials: [
    { label: "Facebook", href: "https://facebook.com" },
    { label: "Twitter", href: "https://x.com" },
    { label: "Linkedin", href: "https://linkedin.com" },
  ],
};

export const liveChat: LiveChat = {
  heading: "Live Chat",
  subheading: "Urgently want to reach us ?",
  text: "We are available 24H, seven days a week. (And I respond within 5 mins!)",
  avatar: "/images/avatar.png",
  buttonLabel: "Start a Conversation",
};

/** Options of the "Select Services" field. The server only accepts these values. */
export const serviceOptions = [
  "Mobile Apps",
  "Website Development",
  "CRM",
  "PMS",
  "Digital Marketing",
  "SaaS Software",
  "IVR Solutions",
  "Customised Dialer",
  "IT Staffing Services",
  "Other",
] as const;

/** Options of the optional "Budget" field. The server only accepts these values (or an empty choice). */
export const budgetOptions = [
  "Under $5,000",
  "$5,000 - $10,000",
  "$10,000 - $25,000",
  "$25,000+",
] as const;
