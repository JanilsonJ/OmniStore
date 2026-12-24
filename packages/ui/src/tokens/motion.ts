/** Durações em ms. */
export const motion = {
  press: 90,
  fast: 160,
  base: 240,
  screen: 320,
  hero: 360,
  celebrate: 600,
  /** Intervalo entre os itens de uma cascata. */
  stagger: 40,
  /** Carregamento mais curto que isto não mostra skeleton. */
  skeletonDelay: 1000,
  /** Fade que substitui os deslocamentos no movimento reduzido. */
  reducedFade: 150,
} as const;

/**
 * Pontos de controle das curvas cúbicas. São números, e não funções, porque
 * servem tanto ao `Animated` do React Native quanto ao Reanimated.
 */
export const easing = {
  standard: [0.2, 0, 0, 1],
  exit: [0.3, 0, 0.8, 0.15],
  enter: [0.05, 0.7, 0.1, 1],
} as const;

// `mass: 1` é explícito porque o padrão do Reanimated 4 é 4, o que mudaria
// completamente o comportamento destes valores.
export const spring = {
  snappy: { mass: 1, stiffness: 420, damping: 34 },
  gentle: { mass: 1, stiffness: 220, damping: 28 },
  bouncy: { mass: 1, stiffness: 380, damping: 18 },
} as const;

/** Quanto um elemento encolhe enquanto está pressionado. */
export const pressScale = 0.96;
export const iconPressScale = 0.82;

/** Tamanho que o contador atinge ao pulsar. */
export const badgePulseScale = 1.35;

/** De onde o selo de um resgate parte antes de assentar. */
export const stamp = { scale: 1.6, tilt: '-12deg' } as const;

/** Deslocamento do conteúdo na troca de aba, em dp. */
export const tabShift = 32;

/** Amplitude do tremor de um campo com erro, em dp. */
export const shakeDistance = 6;
