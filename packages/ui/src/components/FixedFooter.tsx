import React, { ReactNode, useLayoutEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { declareFooter } from '../feedback/footerHeight';
import { useTheme } from '../theme/useTheme';
import { BORDER_WIDTH } from '../tokens/layout';
import { space } from '../tokens/spacing';

export type FixedFooterProps = {
  children: ReactNode;
  /**
   * Passe `false` quando a tela não está à vista (`useIsFocused`): telas de uma
   * pilha continuam montadas, e o rodapé delas não deve empurrar o toast.
   */
  active?: boolean;
};

/**
 * Rodapé fixo de uma tela de foco. Informa a própria altura ao `FeedbackHost`,
 * que põe o toast acima dele. Deve encostar na área do sistema, como numa
 * `Screen` com `bottom="system"`.
 */
export function FixedFooter({ children, active = true }: FixedFooterProps) {
  const { colors } = useTheme();
  const [height, setHeight] = useState(0);

  useLayoutEffect(
    () => (active && height > 0 ? declareFooter(height) : undefined),
    [active, height],
  );

  return (
    <View
      onLayout={event => setHeight(event.nativeEvent.layout.height)}
      style={[
        styles.footer,
        { backgroundColor: colors.surface, borderTopColor: colors.border },
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    paddingHorizontal: space[4],
    paddingVertical: space[3],
    gap: space[3],
    borderTopWidth: BORDER_WIDTH,
  },
});
