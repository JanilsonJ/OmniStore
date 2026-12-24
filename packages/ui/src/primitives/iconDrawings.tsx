import React from 'react';
import { Circle, Path } from 'react-native-svg';

// Desenhos de docs/ui-ux/tokens/icones.json. Só entram os que já são usados.
export const iconDrawings = {
  cart: (
    <>
      <Path d="M3 4h2.2l2.2 11h10.1l2-8H6" />
      <Circle cx={9} cy={19.5} r={1.4} />
      <Circle cx={17} cy={19.5} r={1.4} />
    </>
  ),
  check: <Path d="m4.5 12.5 5 5 10-11" />,
};

export type IconName = keyof typeof iconDrawings;
