import React, { useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import {
  BottomSheet,
  Button,
  Card,
  LARGE_FONT_SCALE,
  ListItem,
  space,
  Text,
} from '@omnistore/ui';

/** "Sair da conta", sempre com confirmação. */
export function SignOutCard({ onSignOut }: { onSignOut: () => void }) {
  const [confirming, setConfirming] = useState(false);
  const stacked = useWindowDimensions().fontScale > LARGE_FONT_SCALE;
  const close = () => setConfirming(false);
  const action = stacked ? undefined : styles.action;

  return (
    <>
      <Card>
        <ListItem
          icon="logout"
          tone="danger"
          title="Sair da conta"
          subtitle="Apaga a sessão salva neste aparelho"
          onPress={() => setConfirming(true)}
          testID="sign-out"
        />
      </Card>
      <BottomSheet visible={confirming} title="Sair da conta?" onClose={close}>
        <Text color="textMuted">
          A sessão salva neste aparelho será apagada. Para voltar, entre de
          novo.
        </Text>
        <View style={[styles.actions, !stacked && styles.sideBySide]}>
          <Button
            label="Cancelar"
            variant="outline"
            onPress={close}
            style={action}
          />
          <Button
            label="Sair"
            tone="danger"
            leading="logout"
            onPress={onSignOut}
            style={action}
          />
        </View>
      </BottomSheet>
    </>
  );
}

const styles = StyleSheet.create({
  actions: { marginTop: space[4], gap: space[2] },
  sideBySide: { flexDirection: 'row' },
  action: { flex: 1 },
});
