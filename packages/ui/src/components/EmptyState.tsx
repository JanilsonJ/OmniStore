import React from 'react';
import type { IconName } from '../primitives/iconDrawings';
import { StateAction, StateMessage } from './StateMessage';

export type EmptyStateProps = {
  icon: IconName;
  title: string;
  description?: string;
  /** O próximo passo, como "Explorar a Loja". */
  action?: StateAction;
};

/** Não há o que mostrar, e isso não é um erro. */
export function EmptyState(props: EmptyStateProps) {
  return (
    <StateMessage
      {...props}
      iconColor="onPrimarySoft"
      iconBackground="primarySoft"
    />
  );
}
