import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import { AccessibilityInfo, Platform } from 'react-native';
import { ActiveToast, toastStore } from './toast';
import { useScreenReaderEnabled } from './useScreenReaderEnabled';

const VISIBLE_MS = 5000;

/**
 * Toast atual, já cuidando da expiração e, no iOS, do anúncio ao leitor de tela
 * (no Android, a região viva do `FeedbackHost` anuncia).
 */
export function useToast(): {
  current: ActiveToast | null;
  /** Suspende a expiração do toast atual enquanto for `true`. */
  setHeld: (held: boolean) => void;
  /** O toast não expira sozinho e precisa de um botão para fechar. */
  closable: boolean;
} {
  const current = useSyncExternalStore(
    toastStore.subscribe,
    toastStore.getSnapshot,
  );
  const screenReaderEnabled = useScreenReaderEnabled();
  // Quem usa leitor de tela precisa de tempo para chegar até a ação.
  const closable = Boolean(current?.action) && screenReaderEnabled;
  // Guarda o id: um toast novo não herda o arrasto do anterior.
  const [heldId, setHeldId] = useState<number | null>(null);
  const currentId = current?.id ?? null;
  const setHeld = useCallback(
    (held: boolean) => setHeldId(held ? currentId : null),
    [currentId],
  );

  useEffect(() => {
    if (!current || Platform.OS === 'android') return;

    const { message, action } = current;
    AccessibilityInfo.announceForAccessibility(
      action ? `${message} Ação disponível: ${action.label}.` : message,
    );
  }, [current]);

  useEffect(() => {
    if (!current || current.id === heldId || closable) return;

    const timer = setTimeout(() => toastStore.dismiss(current.id), VISIBLE_MS);
    return () => clearTimeout(timer);
  }, [current, heldId, closable]);

  return { current, setHeld, closable };
}
