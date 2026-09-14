import Header from "../components/ag/Header";
import Hero from "../components/ag/Hero";
import ServiceStrip from "../components/ag/ServiceStrip";
import About from "../components/ag/About";
import Services from "../components/ag/Services";
import WhyAG from "../components/ag/WhyAG";
import Process from "../components/ag/Process";
import Innovation from "../components/ag/Innovation";
import CTA from "../components/ag/CTA";
import Contact from "../components/ag/Contact";
import Footer from "../components/ag/Footer";

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-ag-navy focus:px-3 focus:py-2 focus:text-white">
        Skip to main content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <ServiceStrip />
        <About />
        <Services />
        <WhyAG />
        <Process />
        <Innovation />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
