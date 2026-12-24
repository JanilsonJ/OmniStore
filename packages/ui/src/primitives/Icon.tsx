import React from 'react';
import Svg from 'react-native-svg';
import { useTheme } from '../theme/useTheme';
import type { ColorToken } from '../tokens/colors';
import { ICON_GRID, ICON_STROKE_WIDTH, iconSize } from '../tokens/icon';
import { IconName, iconDrawings } from './iconDrawings';

export type IconProps = {
  name: IconName;
  /** Nome do token; o valor muda com o tema. */
  color?: ColorToken;
  size?: keyof typeof iconSize;
  /** Preenche o desenho, como a estrela de uma nota. */
  filled?: boolean;
};

/**
 * Ícone de traço do sistema. É decorativo e fica fora do leitor de tela: quem
 * precisa de rótulo é o controle que o contém.
 */
export function Icon({
  name,
  color = 'text',
  size = 'md',
  filled = false,
}: IconProps) {
  const { colors } = useTheme();

  return (
    <Svg
      width={iconSize[size]}
      height={iconSize[size]}
      viewBox={`0 0 ${ICON_GRID} ${ICON_GRID}`}
      fill={filled ? colors[color] : 'none'}
      stroke={colors[color]}
      strokeWidth={ICON_STROKE_WIDTH}
      strokeLinecap="round"
      strokeLinejoin="round"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {iconDrawings[name]}
    </Svg>
  );
}
