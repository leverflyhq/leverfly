import Hero from '../components/Hero';
import ProblemSection from '../components/ProblemSection';
import Methodology from '../components/Methodology';
import ServicesOverview from '../components/ServicesOverview';
import WhyLeverFly from '../components/WhyLeverFly';
import Testimonials from '../components/Testimonials';
import MarqueeBanner from '../components/MarqueeBanner';
import SEO from '../components/SEO';

const Home = () => {
  return (
    <>
      <SEO title="LeverFly — AI-Powered Business Engineering" description="We engineer intelligent workflows, AI automations, and custom software that replace manual chaos with scalable operations." />
      <Hero />
      <MarqueeBanner text="Engineering Intelligence" repeat={8} />
      <ProblemSection />
      <ServicesOverview />
      <Methodology />
      <Testimonials />
      <WhyLeverFly />
    </>
  );
};

export default Home;
