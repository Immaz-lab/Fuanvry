import Navbar from '@/components/sections/Navbar';
import Hero from '@/components/sections/Hero';
import LogoMarquee from '@/components/sections/LogoMarquee';
import Services from '@/components/sections/Services';
import Stats from '@/components/sections/Stats';
import Approach from '@/components/sections/Approach';
import Process from '@/components/sections/Process';
import Industries from '@/components/sections/Industries';
import Work from '@/components/sections/Work';
import TechStack from '@/components/sections/TechStack';
import Testimonials from '@/components/sections/Testimonials';
import CTA from '@/components/sections/CTA';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <LogoMarquee />
        <Services />
        <Stats />
        <Approach />
        <Process />
        <Industries />
        <Work />
        <Testimonials />
        <TechStack />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
