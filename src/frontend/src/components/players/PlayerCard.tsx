import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Player } from '../../backend';

interface PlayerCardProps {
  player: Player;
}

export default function PlayerCard({ player }: PlayerCardProps) {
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

  return (
    <Card className="group overflow-hidden transition-all hover:scale-105 hover:shadow-xl">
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
          <div className="mb-3 flex items-center justify-between text-sm text-muted-foreground">
            <span>{player.nationality}</span>
            <span>{Number(player.age)} years</span>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-muted/50 p-2">
            <span className="text-xs font-medium text-muted-foreground">Rating</span>
            <div className="flex items-center gap-1">
              <span className="text-xl font-bold text-pitch-green">{Number(player.rating)}</span>
              <span className="text-xs text-muted-foreground">/100</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
