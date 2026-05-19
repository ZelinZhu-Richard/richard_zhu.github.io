import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Projects } from "@/components/Projects";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <div className="divider mx-auto w-full max-w-5xl" />
        <Projects />
        <div className="divider mx-auto w-full max-w-5xl" />
        <About />
        <div className="divider mx-auto w-full max-w-5xl" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
