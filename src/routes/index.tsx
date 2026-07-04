import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/aranea/Nav";
import { Hero } from "@/components/aranea/Hero";
import { Services } from "@/components/aranea/Services";
import {
  About, Work, Process, Testimonials, Pricing, FAQ, Contact, Footer, FloatingWidgets,
} from "@/components/aranea/Sections";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div id="top" className="grain relative">
      <Nav />
      <main>
        <Hero />
        <Services />
        <About />
        <Work />
        <Process />
        <Testimonials />
        <Pricing />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingWidgets />
    </div>
  );
}
