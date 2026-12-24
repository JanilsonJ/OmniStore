import { Easing } from 'react-native';
import {
  BottomTabNavigationOptions,
  SceneStyleInterpolators,
} from '@react-navigation/bottom-tabs';
import { easing, motion, tabShift, useReducedMotion } from '@omnistore/ui';

// -1 é uma aba à esquerda da atual e 1 à direita: o conteúdo vem do lado dela.
const shift: BottomTabNavigationOptions['sceneStyleInterpolator'] = ({
  current,
}) => ({
  sceneStyle: {
    opacity: current.progress.interpolate({
      inputRange: [-1, 0, 1],
      outputRange: [0, 1, 0],
    }),
    transform: [
      {
        translateX: current.progress.interpolate({
          inputRange: [-1, 0, 1],
          outputRange: [-tabShift, 0, tabShift],
        }),
      },
    ],
  },
});

const SHIFT: BottomTabNavigationOptions = {
  sceneStyleInterpolator: shift,
  transitionSpec: {
    animation: 'timing',
    config: {
      duration: motion.base,
      easing: Easing.bezier(...easing.standard),
    },
  },
};

const FADE: BottomTabNavigationOptions = {
  sceneStyleInterpolator: SceneStyleInterpolators.forFade,
  transitionSpec: {
    animation: 'timing',
    config: { duration: motion.reducedFade, easing: Easing.linear },
  },
};

/** Transição entre abas; no movimento reduzido, só um fade curto. */
export function useTabTransition(): BottomTabNavigationOptions {
  return useReducedMotion() ? FADE : SHIFT;
}
