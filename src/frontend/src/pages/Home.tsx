import HeroSection from '../components/home/HeroSection';
import StatisticsSection from '../components/home/StatisticsSection';
import FeaturedPlayersCarousel from '../components/home/FeaturedPlayersCarousel';
import HowItWorksSection from '../components/home/HowItWorksSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import ScoutCTASection from '../components/home/ScoutCTASection';

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <StatisticsSection />
      <FeaturedPlayersCarousel />
      <HowItWorksSection />
      <TestimonialsSection />
      <ScoutCTASection />
    </div>
  );
}
