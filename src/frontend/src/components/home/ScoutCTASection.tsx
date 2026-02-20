import { Button } from '@/components/ui/button';
import { CheckCircle2 } from 'lucide-react';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';

export default function ScoutCTASection() {
  const { login, identity } = useInternetIdentity();

  const benefits = [
    'Access to thousands of talented players worldwide',
    'Advanced filtering and search capabilities',
    'Detailed player profiles with statistics and videos',
    'Direct connection with promising talent',
    'Regular updates on new player registrations',
  ];

  return (
    <section className="bg-gradient-to-br from-pitch-green to-pitch-dark py-16 text-white md:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl lg:text-5xl">
            Are You a <span className="text-yellow-400">Scout?</span>
          </h2>
          <p className="mb-8 text-lg text-white/90 md:text-xl">
            Join our platform and discover the next generation of football stars
          </p>

          <div className="mb-8 grid gap-4 text-left sm:grid-cols-2">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-yellow-400" />
                <span className="text-white/90">{benefit}</span>
              </div>
            ))}
          </div>

          <Button
            size="lg"
            className="h-14 bg-yellow-400 px-12 text-lg font-semibold text-pitch-dark hover:bg-yellow-300"
            onClick={login}
            disabled={!!identity}
          >
            {identity ? 'Already Logged In' : 'Join as a Scout'}
          </Button>
        </div>
      </div>
    </section>
  );
}
