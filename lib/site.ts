export const siteConfig = {
  name: "Pawly",
  shortDescription:
    "Your habits, their happiness. Turn your small daily habits into big adventures alongside your virtual pet.",
  description:
    "Pawly turns your small daily habits into big adventures. Complete your goals, earn rewards, and help your virtual pet grow every day. The app is currently in development.",
  url: process.env.NEXT_PUBLIC_SITE_URL,
  navigation: [
    { label: "Home", href: "#home" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Features", href: "#features" },
  ],
  footerNavigation: [
    { label: "Home", href: "#home" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Features", href: "#features" },
    { label: "Under construction", href: "#under-construction" },
  ],
  primaryCta: {
    label: "Discover Pawly",
    href: "#how-it-works",
  },
} as const;
