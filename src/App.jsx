import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustHighlights from './components/TrustHighlights';
import About from './components/About';
import Services from './components/Services';
import CostEstimator from './components/CostEstimator';
import BlueprintViewer from './components/BlueprintViewer';
import Projects from './components/Projects';
import Expertise from './components/Expertise';
import QualityStandards from './components/QualityStandards';
import WhyChooseUs from './components/WhyChooseUs';
import Process from './components/Process';
import ServiceAreas from './components/ServiceAreas';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';
import ScrollProgress from './components/ScrollProgress';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <TrustHighlights />
        <About />
        <Services />
        <CostEstimator />
        <BlueprintViewer />
        <Projects />
        <Expertise />
        <QualityStandards />
        <WhyChooseUs />
        <Process />
        <ServiceAreas />
        <FAQ />
        <CTA />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
