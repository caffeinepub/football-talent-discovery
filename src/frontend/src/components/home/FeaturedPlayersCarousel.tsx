import { useEffect, useState } from 'react';
import { useGetFeaturedPlayers } from '../../hooks/useQueries';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import SkeletonCard from '../common/SkeletonCard';
import type { CarouselApi } from '@/components/ui/carousel';

export default function FeaturedPlayersCarousel() {
  const { data: players, isLoading } = useGetFeaturedPlayers();
  const [api, setApi] = useState<CarouselApi>();

  useEffect(() => {
    if (!api) return;

    const interval = setInterval(() => {
      api.scrollNext();
    }, 4000);

    return () => clearInterval(interval);
  }, [api]);

  const getPositionColor = (position: string) => {
    switch (position) {
      case 'goalkeeper':
        return 'bg-yellow-500';
      case 'defender':
        return 'bg-blue-500';
      case 'midfielder':
        return 'bg-green-500';
      case 'forward':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  if (isLoading) {
    return (
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">
              Featured <span className="text-pitch-green">Players</span>
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Discover top-rated talent from around the world
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {Array.from({ length: 5 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!players || players.length === 0) {
    return null;
  }

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Featured <span className="text-pitch-green">Players</span>
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Discover top-rated talent from around the world
          </p>
        </div>

        <Carousel
          setApi={setApi}
          opts={{
            align: 'start',
            loop: true,
          }}
          className="mx-auto w-full max-w-6xl"
        >
          <CarouselContent>
            {players.map((player) => (
              <CarouselItem key={player.id.toString()} className="md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                <div className="p-1">
                  <Card className="group overflow-hidden transition-all hover:shadow-xl">
                    <CardContent className="p-0">
                      <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-pitch-green/20 to-pitch-dark/20">
                        <img
                          src={player.photoUrl || '/assets/generated/featured-player-1.dim_300x300.png'}
                          alt={player.fullName}
                          className="h-full w-full object-cover transition-transform group-hover:scale-110"
                        />
                        <div className="absolute right-2 top-2">
                          <Badge className={`${getPositionColor(player.position)} text-white`}>
                            {player.position}
                          </Badge>
                        </div>
                      </div>
                      <div className="p-4">
                        <h3 className="mb-2 text-lg font-bold">{player.fullName}</h3>
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <span>{player.nationality}</span>
                          <span>{Number(player.age)} years</span>
                        </div>
                        <div className="mt-2 flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">Rating</span>
                          <div className="flex items-center gap-1">
                            <span className="text-lg font-bold text-pitch-green">{Number(player.rating)}</span>
                            <span className="text-xs text-muted-foreground">/100</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
      </div>
    </section>
  );
}
