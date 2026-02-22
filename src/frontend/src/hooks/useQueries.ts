import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';

export function useCheckPresetExists() {
  const { actor, isFetching } = useActor();

  return useQuery<boolean>({
    queryKey: ['preset-exists'],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isPresetStored();
    },
    enabled: !!actor && !isFetching,
  });
}
