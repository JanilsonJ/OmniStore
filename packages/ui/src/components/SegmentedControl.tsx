import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from '../primitives/Text';
import { useTheme } from '../theme/useTheme';
import { MIN_TOUCH_TARGET } from '../tokens/layout';
import { radius } from '../tokens/radius';
import { space } from '../tokens/spacing';
import { SegmentThumb } from './SegmentThumb';

export type SegmentedControlProps<Value extends string> = {
  /** Título do grupo, também lido pelo leitor de tela. */
  label: string;
  /** Esconde o título na tela quando as próprias opções já dizem o assunto. */
  labelHidden?: boolean;
  options: ReadonlyArray<{ value: Value; label: string }>;
  value: Value;
  onChange: (value: Value) => void;
};

/** Escolha única entre poucas opções, lado a lado. */
export function SegmentedControl<Value extends string>({
  label,
  labelHidden = false,
  options,
  value,
  onChange,
}: SegmentedControlProps<Value>) {
  const { colors } = useTheme();
  const [segmentWidth, setSegmentWidth] = useState(0);
  const selected = options.findIndex(option => option.value === value);

  return (
    <View style={styles.group}>
      {!labelHidden && (
        <Text variant="label" color="textMuted">
          {label}
        </Text>
      )}
      <View
        accessibilityRole="radiogroup"
        accessibilityLabel={label}
        style={[styles.track, { backgroundColor: colors.muted }]}
      >
        <View
          style={styles.row}
          onLayout={event =>
            setSegmentWidth(event.nativeEvent.layout.width / options.length)
          }
        >
          {/* Só existe depois de medido, para não deslizar ao abrir a tela. */}
          {segmentWidth > 0 && (
            <SegmentThumb index={selected} width={segmentWidth} />
          )}
          {options.map(option => {
            const checked = option.value === value;

            return (
              <Pressable
                key={option.value}
                accessibilityRole="radio"
                accessibilityState={{ checked }}
                accessibilityLabel={option.label}
                onPress={() => onChange(option.value)}
                style={styles.segment}
              >
                <Text
                  variant="label"
                  color={checked ? 'text' : 'textMuted'}
                  // Três opções com fonte 2,0 não quebram no meio da palavra.
                  numberOfLines={1}
                  adjustsFontSizeToFit
                >
                  {option.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  group: { gap: space[2] },
  track: { padding: space[1], borderRadius: radius.lg },
  row: { flexDirection: 'row' },
  segment: {
    flex: 1,
    minHeight: MIN_TOUCH_TARGET,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: space[1],
  },
});
