import { useMutation } from '@tanstack/react-query';
import { authService } from '../services/authService';
import { useAuthStore } from '../store/useAuthStore';

export function useLoginMutation() {
  const setSession = useAuthStore((state) => state.setSession);

  return useMutation({
    mutationFn: authService.login,
    onSuccess: (session) => {
      setSession(session);
    },
  });
}

export function useRegisterMutation() {
  return useMutation({
    mutationFn: authService.register,
  });
}
