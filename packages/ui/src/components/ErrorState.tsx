import React from 'react';
import { View } from 'react-native';
import type { IconName } from '../primitives/iconDrawings';
import { StateMessage } from './StateMessage';

export type ErrorStateProps = {
  /** O que não deu certo. */
  title: string;
  /** O que fazer a respeito. */
  description?: string;
  /** Todo erro oferece tentar de novo. */
  onRetry: () => void;
  /** Padrão: sem rede. */
  icon?: IconName;
};

/** Falha recuperável, anunciada ao leitor de tela quando aparece. */
export function ErrorState({
  title,
  description,
  onRetry,
  icon = 'wifiOff',
}: ErrorStateProps) {
  return (
    <View accessibilityLiveRegion="polite">
      <StateMessage
        icon={icon}
        iconColor="danger"
        iconBackground="dangerSoft"
        title={title}
        description={description}
        action={{
          label: 'Tentar novamente',
          leading: 'refresh',
          onPress: onRetry,
        }}
      />
    </View>
  );
}
