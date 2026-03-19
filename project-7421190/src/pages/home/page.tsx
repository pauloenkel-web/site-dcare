import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import HeroSection from './components/HeroSection';
import ServicesOverview from './components/ServicesOverview';
import ValueProposition from './components/ValueProposition';
import HowItWorks from './components/HowItWorks';
import AboutUs from './components/AboutUs';
import Differentials from './components/Differentials';
import Certifications from './components/Certifications';
import Services from './components/Services';
import UrgencyBlock from './components/UrgencyBlock';
import SocialProof from './components/SocialProof';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import ContactForm from './components/ContactForm';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <ServicesOverview />
        <ValueProposition />
        <HowItWorks />
        <AboutUs />
        <Differentials />
        <Certifications />
        <Services />
        <UrgencyBlock />
        <SocialProof />
        <Testimonials />
        <FAQ />
        <FinalCTA />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
