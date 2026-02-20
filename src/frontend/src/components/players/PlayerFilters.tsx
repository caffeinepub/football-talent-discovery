import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Position, type PlayerFilters as PlayerFiltersType } from '../../backend';
import { Filter, X } from 'lucide-react';

interface PlayerFiltersProps {
  filters: PlayerFiltersType;
  onFiltersChange: (filters: PlayerFiltersType) => void;
}

export default function PlayerFilters({ filters, onFiltersChange }: PlayerFiltersProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [localFilters, setLocalFilters] = useState<PlayerFiltersType>(filters);

  const handleApplyFilters = () => {
    onFiltersChange(localFilters);
    setIsExpanded(false);
  };

  const handleClearFilters = () => {
    const emptyFilters: PlayerFiltersType = {};
    setLocalFilters(emptyFilters);
    onFiltersChange(emptyFilters);
  };

  const hasActiveFilters = Object.keys(filters).length > 0;

  return (
    <div className="mb-8">
      <div className="mb-4 flex items-center justify-between">
        <Button
          variant="outline"
          onClick={() => setIsExpanded(!isExpanded)}
          className="gap-2"
        >
          <Filter className="h-4 w-4" />
          {isExpanded ? 'Hide Filters' : 'Show Filters'}
          {hasActiveFilters && (
            <span className="ml-1 rounded-full bg-pitch-green px-2 py-0.5 text-xs text-white">
              {Object.keys(filters).length}
            </span>
          )}
        </Button>
        {hasActiveFilters && (
          <Button variant="ghost" onClick={handleClearFilters} className="gap-2">
            <X className="h-4 w-4" />
            Clear All
          </Button>
        )}
      </div>

      {isExpanded && (
        <Card>
          <CardContent className="p-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="position">Position</Label>
                <Select
                  value={localFilters.position || ''}
                  onValueChange={(value) =>
                    setLocalFilters({ ...localFilters, position: value as Position })
                  }
                >
                  <SelectTrigger id="position">
                    <SelectValue placeholder="All positions" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="goalkeeper">Goalkeeper</SelectItem>
                    <SelectItem value="defender">Defender</SelectItem>
                    <SelectItem value="midfielder">Midfielder</SelectItem>
                    <SelectItem value="forward">Forward</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="minAge">Minimum Age</Label>
                <Input
                  id="minAge"
                  type="number"
                  placeholder="e.g., 18"
                  value={localFilters.minAge ? Number(localFilters.minAge) : ''}
                  onChange={(e) =>
                    setLocalFilters({
                      ...localFilters,
                      minAge: e.target.value ? BigInt(e.target.value) : undefined,
                    })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="maxAge">Maximum Age</Label>
                <Input
                  id="maxAge"
                  type="number"
                  placeholder="e.g., 25"
                  value={localFilters.maxAge ? Number(localFilters.maxAge) : ''}
                  onChange={(e) =>
                    setLocalFilters({
                      ...localFilters,
                      maxAge: e.target.value ? BigInt(e.target.value) : undefined,
                    })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="nationality">Nationality</Label>
                <Input
                  id="nationality"
                  type="text"
                  placeholder="e.g., Nigeria"
                  value={localFilters.nationality || ''}
                  onChange={(e) =>
                    setLocalFilters({ ...localFilters, nationality: e.target.value || undefined })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="minRating">Minimum Rating</Label>
                <Input
                  id="minRating"
                  type="number"
                  placeholder="e.g., 70"
                  value={localFilters.minRating ? Number(localFilters.minRating) : ''}
                  onChange={(e) =>
                    setLocalFilters({
                      ...localFilters,
                      minRating: e.target.value ? BigInt(e.target.value) : undefined,
                    })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="maxRating">Maximum Rating</Label>
                <Input
                  id="maxRating"
                  type="number"
                  placeholder="e.g., 95"
                  value={localFilters.maxRating ? Number(localFilters.maxRating) : ''}
                  onChange={(e) =>
                    setLocalFilters({
                      ...localFilters,
                      maxRating: e.target.value ? BigInt(e.target.value) : undefined,
                    })
                  }
                />
              </div>
            </div>

            <div className="mt-6 flex gap-4">
              <Button onClick={handleApplyFilters} className="bg-pitch-green hover:bg-pitch-dark">
                Apply Filters
              </Button>
              <Button variant="outline" onClick={() => setIsExpanded(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
