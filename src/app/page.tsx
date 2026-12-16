import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { About } from "@/components/sections/About";
import { Clubs } from "@/components/sections/Clubs";
import { Contacts } from "@/components/sections/Contacts";
import { Documents } from "@/components/sections/Documents";
import { Food } from "@/components/sections/Food";
import { Gallery } from "@/components/sections/Gallery";
import { Groups } from "@/components/sections/Groups";
import { Hero } from "@/components/sections/Hero";
import { ParentsSection } from "@/components/sections/ParentsSection";
import { LangProvider } from "@/i18n/LangProvider";

export default function Page() {
  return (
    <LangProvider>
      <Header />
      <main>
        <Hero />
        <About />
        <Groups />
        <Food />
        <Clubs />
        <ParentsSection />
        <Gallery />
        <Documents />
        <Contacts />
      </main>
      <Footer />
      <WhatsAppFloat />
    </LangProvider>
  );
}
