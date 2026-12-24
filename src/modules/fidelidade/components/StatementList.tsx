import React from 'react';
import { Card, ListItem, Text } from '@omnistore/ui';
import { formatMoney } from '../../../shared/utils/money';
import { formatPoints, pointsFor } from '../rules/points';
import type { UserCartHistory } from '../types/loyalty';

/** O extrato: uma compra por cartão, com os pontos que ela gerou. */
export function StatementList({ carts }: { carts: UserCartHistory[] }) {
  return (
    <>
      {carts.map(cart => (
        <Card key={cart.id}>
          <ListItem
            icon="bag"
            title={`Pedido #${cart.id}`}
            subtitle={`${cart.totalQuantity} ${
              cart.totalQuantity === 1 ? 'item' : 'itens'
            } · ${formatMoney(cart.discountedTotal)}`}
            trailing={
              <Text
                variant="label"
                color="success"
                accessibilityLabel={`Mais ${formatPoints(
                  pointsFor(cart.discountedTotal),
                )} pontos`}
              >
                +{formatPoints(pointsFor(cart.discountedTotal))}
              </Text>
            }
          />
        </Card>
      ))}
    </>
  );
}
