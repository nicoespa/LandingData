import Hero from '@/components/sections/Hero';
import SocialProof from '@/components/sections/SocialProof';
import Problems from '@/components/sections/Problems';
import Solution from '@/components/sections/Solution';
import Process from '@/components/sections/Process';
import Results from '@/components/sections/Results';
import Differentiators from '@/components/sections/Differentiators';
import UseCases from '@/components/sections/UseCases';
import TechStack from '@/components/sections/TechStack';
import FinalCTA from '@/components/sections/FinalCTA';
import Footer from '@/components/sections/Footer';

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Hero />
      <SocialProof />
      <Problems />
      <Solution />
      <Process />
      <Results />
      <Differentiators />
      <UseCases />
      <TechStack />
      <FinalCTA />
      <Footer />
    </main>
  );
}
