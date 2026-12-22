export const siteConfig = {
  name: "Pawly",
  shortDescription:
    "Tus hábitos, su felicidad. Convierte tus pequeños hábitos diarios en grandes aventuras junto a tu mascota virtual.",
  description:
    "Pawly convierte tus pequeños hábitos diarios en grandes aventuras. Completa tus objetivos, consigue recompensas y ayuda a tu mascota virtual a crecer cada día. La app está en construcción.",
  url: process.env.NEXT_PUBLIC_SITE_URL,
  navigation: [
    { label: "Inicio", href: "#inicio" },
    { label: "Cómo funciona", href: "#como-funciona" },
    { label: "Características", href: "#caracteristicas" },
  ],
  footerNavigation: [
    { label: "Inicio", href: "#inicio" },
    { label: "Cómo funciona", href: "#como-funciona" },
    { label: "Características", href: "#caracteristicas" },
    { label: "En construcción", href: "#en-construccion" },
  ],
  primaryCta: {
    label: "Descubre Pawly",
    href: "#como-funciona",
  },
} as const;
