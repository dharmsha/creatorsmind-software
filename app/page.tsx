import Hero from './components/hero';
import ServicesSection from './components/ServicesSection';
// import ProjectsSection from './components/ProjectsSection';
import Testimonials from './components/Testimonials';
import CTASection from './components/CTASection';

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesSection />
      {/* <ProjectsSection /> */}
      <Testimonials />
      <CTASection />
    </>
  );
}