import { useEffect, useState } from 'react';
import { Users, Search, Globe } from 'lucide-react';
import { useGetTotalPlayerCount, useGetTotalScoutCount, useGetTotalNewsletterSubscribers } from '../../hooks/useQueries';
import { Skeleton } from '@/components/ui/skeleton';

function AnimatedCounter({ end, duration = 2000 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setCount(Math.floor(progress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return <span>{count.toLocaleString()}</span>;
}

export default function StatisticsSection() {
  const { data: playerCount, isLoading: isLoadingPlayers } = useGetTotalPlayerCount();
  const { data: scoutCount, isLoading: isLoadingScouts } = useGetTotalScoutCount();
  const { data: subscriberCount, isLoading: isLoadingSubscribers } = useGetTotalNewsletterSubscribers();

  const stats = [
    {
      icon: Users,
      label: 'Registered Players',
      value: playerCount ? Number(playerCount) : 0,
      isLoading: isLoadingPlayers,
    },
    {
      icon: Search,
      label: 'Active Scouts',
      value: scoutCount ? Number(scoutCount) : 0,
      isLoading: isLoadingScouts,
    },
    {
      icon: Globe,
      label: 'Countries Covered',
      value: 45,
      isLoading: false,
      image: '/assets/generated/globe-football-icon.dim_100x100.png',
    },
    {
      label: 'Successful Connections',
      value: 128,
      isLoading: false,
      image: '/assets/generated/handshake-icon.dim_100x100.png',
    },
  ];

  return (
    <section className="bg-gradient-to-b from-background to-muted/20 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Platform <span className="text-pitch-green">Statistics</span>
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Join thousands of players and scouts already using our platform
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group rounded-2xl bg-card p-8 text-center shadow-lg transition-all hover:scale-105 hover:shadow-xl"
            >
              {stat.isLoading ? (
                <>
                  <Skeleton className="mx-auto mb-4 h-16 w-16 rounded-full" />
                  <Skeleton className="mx-auto mb-2 h-12 w-24" />
                  <Skeleton className="mx-auto h-4 w-32" />
                </>
              ) : (
                <>
                  {stat.icon ? (
                    <stat.icon className="mx-auto mb-4 h-16 w-16 text-pitch-green transition-transform group-hover:scale-110" />
                  ) : stat.image ? (
                    <img
                      src={stat.image}
                      alt={stat.label}
                      className="mx-auto mb-4 h-16 w-16 object-contain transition-transform group-hover:scale-110"
                    />
                  ) : null}
                  <div className="mb-2 text-4xl font-bold text-pitch-green">
                    <AnimatedCounter end={stat.value} />
                    {stat.value >= 100 && '+'}
                  </div>
                  <div className="text-sm font-medium text-muted-foreground">{stat.label}</div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
