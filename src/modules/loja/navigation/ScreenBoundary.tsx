import React, { ReactNode } from 'react';
import { SharedTransitionBoundary } from 'react-native-reanimated';
import { useIsFocused } from '@react-navigation/native';

/**
 * O Reanimated só anima um elemento compartilhado entre duas fronteiras, quando
 * muda qual delas está ativa. Sem isto, o `sharedTransitionTag` não faz nada.
 */
function ScreenBoundary({ children }: { children: ReactNode }) {
  const focused = useIsFocused();

  return (
    <SharedTransitionBoundary isActive={focused}>
      {children}
    </SharedTransitionBoundary>
  );
}

/** Para o `screenLayout` da pilha: uma fronteira por tela. */
export function boundaryLayout({ children }: { children: ReactNode }) {
  return <ScreenBoundary>{children}</ScreenBoundary>;
}
