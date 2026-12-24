import React, { Suspense, lazy, useState } from 'react';
import type { ComponentType } from 'react';
import Animated, { FadeIn } from 'react-native-reanimated';
import { motion, useReducedMotion } from '@omnistore/ui';
import { RemoteErrorBoundary } from './RemoteErrorBoundary';
import { RemoteViews, screenViews } from './remoteViews';

type RemoteLoader<Props> = () => Promise<ComponentType<Props> | undefined>;

/**
 * Cria um componente que carrega um módulo remoto, com espera e falha isoladas:
 * se o remote cair, o restante do app continua funcionando. Sem `views`, a
 * espera e a falha ocupam a tela inteira.
 */
export function createRemoteComponent<Props extends object>(
  label: string,
  load: RemoteLoader<Props>,
  { Loading, Unavailable, contentStyle }: RemoteViews = screenViews,
) {
  const createLazy = () =>
    lazy(async () => {
      const RemoteModule = await load();
      // O contrato é só de tipos: um remote publicado pode não ter o export.
      if (!RemoteModule) throw new Error('export ausente no remote');
      return { default: RemoteModule };
    }) as ComponentType<Props>;

  return function RemoteComponent(props: Props) {
    const reduced = useReducedMotion();
    const [{ attempt, Remote }, setRemote] = useState(() => ({
      attempt: 0,
      Remote: createLazy(),
    }));

    // React.lazy guarda a promessa rejeitada; tentar de novo exige outro lazy.
    const retry = () =>
      setRemote(current => ({
        attempt: current.attempt + 1,
        Remote: createLazy(),
      }));

    return (
      <RemoteErrorBoundary
        key={attempt}
        label={label}
        fallback={Unavailable}
        onRetry={retry}
      >
        <Suspense fallback={<Loading />}>
          {/* O conteúdo que chega substitui a espera sem corte seco. */}
          <Animated.View
            style={contentStyle}
            entering={reduced ? undefined : FadeIn.duration(motion.fast)}
          >
            <Remote {...props} />
          </Animated.View>
        </Suspense>
      </RemoteErrorBoundary>
    );
  };
}
