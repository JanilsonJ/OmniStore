import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '../primitives/Text';
import { useTheme } from '../theme/useTheme';
import { radius } from '../tokens/radius';
import { space } from '../tokens/spacing';

export type PriceTagProps = {
  /** Preço que se paga, já formatado. */
  price: string;
  /** Preço de tabela já formatado, mostrado riscado quando há desconto. */
  originalPrice?: string;
  /** Percentual de 0 a 100; é exibido arredondado. */
  discountPercentage?: number;
  /** `lg` é o preço em destaque da página do produto. */
  size?: 'md' | 'lg';
  /**
   * Preço e desconto na mesma linha, sem o valor riscado, que o leitor de tela
   * continua anunciando.
   */
  inline?: boolean;
};

/** Um desconto que arredonda para 0% não é anunciado como desconto. */
function discountOf({ originalPrice, discountPercentage = 0 }: PriceTagProps) {
  const percent = Math.round(discountPercentage);
  return originalPrice && percent > 0 ? { originalPrice, percent } : null;
}

/** O preço como uma frase, também útil no rótulo de quem contém o PriceTag. */
export function describePrice(props: PriceTagProps): string {
  const discount = discountOf(props);
  return discount
    ? `De ${discount.originalPrice} por ${props.price}, ${discount.percent}% de desconto`
    : props.price;
}

/** Preço com o valor de tabela riscado e o desconto em número. */
export function PriceTag(props: PriceTagProps) {
  const { colors } = useTheme();
  const { size = 'md', inline = false } = props;
  const discount = discountOf(props);

  const badge = discount && (
    <View style={[styles.badge, { backgroundColor: colors.successSoft }]}>
      <Text variant="caption" color="success">
        -{discount.percent}%
      </Text>
    </View>
  );
  const price = (
    <Text
      variant={size === 'lg' ? 'title1' : 'title3'}
      numberOfLines={1}
      adjustsFontSizeToFit
    >
      {props.price}
    </Text>
  );

  return (
    <View
      accessible
      accessibilityLabel={describePrice(props)}
      style={inline && styles.line}
    >
      {inline ? (
        <>
          {price}
          {badge}
        </>
      ) : (
        <>
          {discount && (
            <View style={styles.line}>
              <Text variant="caption" color="textMuted" strikethrough>
                {discount.originalPrice}
              </Text>
              {badge}
            </View>
          )}
          {price}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  line: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: space[2],
  },
  badge: { paddingHorizontal: space[1], borderRadius: radius.sm },
});
