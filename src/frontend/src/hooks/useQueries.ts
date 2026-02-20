import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Player, PlayerFilters } from '../backend';
import { toast } from 'sonner';

export function useGetTotalPlayerCount() {
  const { actor, isFetching } = useActor();

  return useQuery<bigint>({
    queryKey: ['totalPlayerCount'],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getTotalPlayerCount();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetTotalScoutCount() {
  const { actor, isFetching } = useActor();

  return useQuery<bigint>({
    queryKey: ['totalScoutCount'],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getTotalScoutCount();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetTotalNewsletterSubscribers() {
  const { actor, isFetching } = useActor();

  return useQuery<bigint>({
    queryKey: ['totalNewsletterSubscribers'],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getTotalNewsletterSubscribers();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetFeaturedPlayers() {
  const { actor, isFetching } = useActor();

  return useQuery<Player[]>({
    queryKey: ['featuredPlayers'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFeaturedPlayers();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetFilteredPlayers(filters: PlayerFilters) {
  const { actor, isFetching } = useActor();

  return useQuery<Player[]>({
    queryKey: ['filteredPlayers', filters],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFilteredPlayers(filters);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetPlayersSortedByAge() {
  const { actor, isFetching } = useActor();

  return useQuery<Player[]>({
    queryKey: ['playersSortedByAge'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPlayersSortedByAge();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetPlayersSortedByNationality() {
  const { actor, isFetching } = useActor();

  return useQuery<Player[]>({
    queryKey: ['playersSortedByNationality'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPlayersSortedByNationality();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubscribeNewsletter() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (email: string) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.subscribeNewsletter(email);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['totalNewsletterSubscribers'] });
      toast.success('Successfully subscribed to newsletter!');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to subscribe. Please try again.');
    },
  });
}

export function useRegisterScout() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.registerScout();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['totalScoutCount'] });
      toast.success('Successfully registered as a scout!');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to register. Please try again.');
    },
  });
}
