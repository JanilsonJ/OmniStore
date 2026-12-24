import { useEffect, useSyncExternalStore } from 'react';
import { AccessibilityInfo } from 'react-native';
import { ActiveToast, toastStore } from './toast';
import { useScreenReaderEnabled } from './useScreenReaderEnabled';

const VISIBLE_MS = 5000;

/** Toast atual, já cuidando do anúncio ao leitor de tela e da expiração. */
export function useToast(): ActiveToast | null {
  const current = useSyncExternalStore(
    toastStore.subscribe,
    toastStore.getSnapshot,
  );
  const screenReaderEnabled = useScreenReaderEnabled();

  useEffect(() => {
    if (!current) return;

    const { message, action } = current;
    AccessibilityInfo.announceForAccessibility(
      action ? `${message} Ação disponível: ${action.label}.` : message,
    );
  }, [current]);

  useEffect(() => {
    // Quem usa leitor de tela precisa de tempo para chegar até a ação.
    if (!current || (current.action && screenReaderEnabled)) return;

    const timer = setTimeout(() => toastStore.dismiss(current.id), VISIBLE_MS);
    return () => clearTimeout(timer);
  }, [current, screenReaderEnabled]);

  return current;
}
