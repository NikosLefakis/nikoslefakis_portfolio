import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Facts from "@/components/Facts";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import ScrollRestore from "@/components/ScrollRestore";

export default function Home() {
  return (
    <main>
      <ScrollRestore />
      <Header />
      <Hero />
      <Facts />
      <Projects />
      <About />
      <Skills />
      <Contact />
      <Footer />
      <BackToTop />
    </main>
  );
}
