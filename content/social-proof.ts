export type Client = { name: string; logo: string; url?: string; dark?: boolean };

export const clients: Client[] = [
  { name: "Talentio", logo: "/clients/talentio.png" },
  { name: "OrcadeHub", logo: "/clients/orcadehub.png", url: "https://www.orcadehub.com" },
  { name: "ThinkOmega", logo: "/clients/thinkomega.png" },
  { name: "Pago Achievers", logo: "/clients/pago-achievers.png", dark: true },
  { name: "Logi Works", logo: "/clients/logiworks.png" },
  { name: "Fixity EDX", logo: "/clients/fixity-edx.png" },
  { name: "Logic While", logo: "/clients/logic-while.png" },
  { name: "School of Digital Skills", logo: "/clients/school-of-digital-skills.png" },
  { name: "Taleeo Learning", logo: "/clients/taleeo-learning.png", dark: true },
  { name: "Talent Shine", logo: "/clients/talent-shine.png" },
  { name: "Tech Projects Hub", logo: "/clients/tech-projects-hub.png", dark: true },
];

export type Testimonial = { quote: string; role: string; company: string; initials: string };

export const testimonials: Testimonial[] = [
  {
    quote:
      "AccelMinds helped us scale our CRT programs across multiple campuses seamlessly. Their trainers are professional, punctual, and extremely effective.",
    role: "Director",
    company: "Pago Achievers",
    initials: "PA",
  },
  {
    quote:
      "The training feedback from students improved significantly. They also customized a test portal that saved hours every week.",
    role: "CRT Coordinator",
    company: "Talentio",
    initials: "TA",
  },
  {
    quote:
      "We finally found a training partner that delivers what they promise: quality trainers and tech that just works.",
    role: "Director",
    company: "ThinkOmega",
    initials: "TO",
  },
  {
    quote:
      "Customized training modules and a professional approach helped us scale efficiently. A reliable partner.",
    role: "Kavya",
    company: "Tech Projects Hub",
    initials: "TP",
  },
];
