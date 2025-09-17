import Hero from "../components/Hero"
import ValueProposition from "../components/ValueProposition"
import Services from "../components/Services"
import CaseStudy from "../components/CaseStudy"
import About from "../components/About"
import Contact from "../components/Contact"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />

      {/* Services Section */}
      <div id="services">
        <Services />
      </div>

      {/* Value Proposition */}
      <ValueProposition />

      {/* Case Studies Section */}
      <div id="case-studies">
        <CaseStudy />
      </div>

      {/* About Section */}
      <div id="about">
        <About />
      </div>

      {/* Contact Section */}
      <div id="contact">
        <Contact />
      </div>
    </div>
  )
}
