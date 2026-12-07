export const site = {
  name: "AccelMinds Solutions",
  legalName: "AccelMinds Solutions Pvt. Ltd.",
  url: "https://accelmindssolutions.com",
  tagline: "Accelerate Minds. Shape Futures.",
  slogan: "Accelerate the Future of Learning.",
  description:
    "AccelMinds partners with engineering colleges and training companies to deliver placement training, industry-readiness programs, expert trainers and a learning platform with daily assessments and progress reports.",
  email: "accelminds.contact@gmail.com",
  phone: "+91 93928 97741",
  phoneHref: "tel:+919392897741",
  whatsappHref:
    "https://wa.me/919392897741?text=Hi%20AccelMinds%2C%20I%27d%20like%20to%20know%20more%20about%20your%20training%20programs.",
  location: "Hyderabad, India",
  // Learning platform login. Override with NEXT_PUBLIC_PLATFORM_URL once the platform moves to its own subdomain.
  platformUrl: process.env.NEXT_PUBLIC_PLATFORM_URL ?? "https://accelminds.duckdns.org",
  platformName: "AccelMinds Learning Platform",
};

export const nav = [
  { label: "Programs", href: "/programs" },
  { label: "Platform", href: "/platform" },
  { label: "For Colleges", href: "/colleges" },
  { label: "For Training Partners", href: "/training-partners" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// TODO(verify): figures carried over from the previous website. Confirm before launch.
export const stats = [
  { value: "5000+", label: "Learners trained" },
  { value: "100+", label: "Projects delivered" },
  { value: "50+", label: "Industry experts" },
  { value: "95%", label: "Client satisfaction" },
];
