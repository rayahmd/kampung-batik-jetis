import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { About } from "@/components/home/About";
import { Experiences } from "@/components/home/Experiences";
import { Motifs } from "@/components/home/Motifs";
import { Testimonials } from "@/components/home/Testimonials";
import { LatestArticles } from "@/components/home/LatestArticles";
import { Contact } from "@/components/home/Contact";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Experiences />
        <Motifs />
        <Testimonials />
        <LatestArticles />
        <Contact />
      </main>
      <Footer />
    </>
  );
}