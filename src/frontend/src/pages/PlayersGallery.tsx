import { useState } from 'react';
import { useGetFilteredPlayers } from '../hooks/useQueries';
import PlayerCard from '../components/players/PlayerCard';
import PlayerFilters from '../components/players/PlayerFilters';
import SkeletonCard from '../components/common/SkeletonCard';
import type { PlayerFilters as PlayerFiltersType } from '../backend';

export default function PlayersGallery() {
  const [filters, setFilters] = useState<PlayerFiltersType>({});
  const { data: players, isLoading } = useGetFilteredPlayers(filters);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 py-12">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold md:text-5xl">
            Discover <span className="text-pitch-green">Football Talent</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Browse our database of talented players from around the world
          </p>
        </div>

        <PlayerFilters filters={filters} onFiltersChange={setFilters} />

        <div className="mt-8">
          {isLoading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : players && players.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {players.map((player) => (
                <PlayerCard key={player.id.toString()} player={player} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-card p-12 text-center shadow-lg">
              <p className="text-lg text-muted-foreground">
                No players found matching your criteria. Try adjusting your filters.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
