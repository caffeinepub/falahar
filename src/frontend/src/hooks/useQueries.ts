// This file is for React Query hooks that interact with the backend
// Currently, the backend has no methods, so this file is empty but ready for future use

import { useActor } from './useActor';
import { useQuery } from '@tanstack/react-query';

// Example query hook structure (not used yet as backend is empty):
// export function useExampleQuery() {
//   const { actor, isFetching } = useActor();
//   return useQuery({
//     queryKey: ['example'],
//     queryFn: async () => {
//       if (!actor) return null;
//       return actor.exampleMethod();
//     },
//     enabled: !!actor && !isFetching,
//   });
// }

export {};
