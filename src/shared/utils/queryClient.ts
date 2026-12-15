import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // Considera os dados frescos por 5 minutos
      retry: 1,                 // Tenta novamente 1 vez se a rede falhar
    },
  },
});
