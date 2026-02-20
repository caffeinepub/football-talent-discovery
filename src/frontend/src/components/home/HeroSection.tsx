import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-pitch-green via-pitch-dark to-pitch-green/80">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'url(/assets/generated/hero-stadium.dim_1920x1080.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="container relative mx-auto px-4 py-24 md:py-32 lg:py-40">
        <div className="mx-auto max-w-4xl text-center text-white">
          <h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl lg:text-7xl">
            Discover the Next Generation of <span className="text-yellow-400">Football Stars</span>
          </h1>
          <p className="mb-8 text-lg leading-relaxed text-white/90 md:text-xl lg:text-2xl">
            OWOOLAB IWE BALL connects talented players with professional scouts worldwide. Showcase your skills, get discovered, and take your football career to the next level.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              className="h-12 bg-yellow-400 px-8 text-lg font-semibold text-pitch-dark hover:bg-yellow-300"
              onClick={() => navigate({ to: '/players' })}
            >
              Explore Players <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 border-2 border-white bg-transparent px-8 text-lg font-semibold text-white hover:bg-white/10"
              onClick={() => navigate({ to: '/about' })}
            >
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
