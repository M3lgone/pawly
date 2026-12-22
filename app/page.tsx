import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Features } from "@/components/sections/Features";
import { Gamification } from "@/components/sections/Gamification";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { UnderConstruction } from "@/components/sections/UnderConstruction";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="contenido">
        <Hero />
        <HowItWorks />
        <Gamification />
        <Features />
        <UnderConstruction />
      </main>
      <Footer />
    </>
  );
}
