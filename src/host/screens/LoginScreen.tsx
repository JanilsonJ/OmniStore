import React from 'react';
import { Keyboard, StyleSheet, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Button, FormScreen, space, Text, TextField } from '@omnistore/ui';
import { BrandMark } from '../components/BrandMark';
import { Notice } from '../components/Notice';
import { authErrorMessage } from '../forms/authMessages';
import { validateLogin } from '../forms/authValidation';
import { useFormFields } from '../forms/useFormFields';
import { useLoginMutation } from '../hooks/useAuthMutations';
import { AuthStackParamList } from '../navigation/AuthNavigator';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export function LoginScreen({ navigation }: Props) {
  const { mutate: signIn, isPending, error, reset } = useLoginMutation();
  const form = useFormFields({
    fields: ['username', 'password'],
    validate: validateLogin,
    // A recusa do servidor deixa de valer quando algo muda.
    onEdit: () => {
      if (error) reset();
    },
  });

  const submit = () => {
    // O "concluir" do teclado não passa pelo botão, que já fica bloqueado.
    if (isPending) return;
    form.submit(({ username, password }) => {
      // Sem o teclado, o aviso de erro do servidor não fica escondido atrás dele.
      Keyboard.dismiss();
      signIn({ username: username.trim(), password });
    });
  };

  return (
    <FormScreen>
      <View style={styles.intro}>
        <BrandMark />
        <Text variant="title1" accessibilityRole="header">
          Que bom ter você aqui
        </Text>
        <Text color="textMuted">
          Entre para comprar e acompanhar seus pontos.
        </Text>
      </View>

      <View style={styles.fields}>
        <TextField
          {...form.bind('username')}
          label="Usuário"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="username"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => form.focus('password')}
          testID="login-username"
        />
        <TextField
          {...form.bind('password')}
          label="Senha"
          secure
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="current-password"
          returnKeyType="done"
          onSubmitEditing={submit}
          testID="login-password"
        />
      </View>

      <Notice
        tone="danger"
        message={error ? authErrorMessage(error) : undefined}
      />

      <View style={styles.actions}>
        <Button
          label="Entrar"
          size="lg"
          loading={isPending}
          onPress={submit}
          testID="login-submit"
        />
        <Button
          label="Usar conta de demonstração"
          variant="secondary"
          leading="spark"
          disabled={isPending}
          onPress={() =>
            form.fill({ username: 'emilys', password: 'emilyspass' })
          }
        />
      </View>

      <View style={styles.footer}>
        <Text color="textMuted">Ainda não tem conta?</Text>
        <Button
          label="Criar conta"
          variant="ghost"
          size="sm"
          onPress={() => {
            reset();
            navigation.navigate('Register');
          }}
        />
      </View>
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  intro: {
    alignItems: 'flex-start',
    gap: space[2],
    marginTop: space[6],
    marginBottom: space[6],
  },
  fields: { gap: space[4] },
  actions: { marginTop: space[5], gap: space[3] },
  footer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    // Vai para a base da tela quando sobra espaço.
    marginTop: 'auto',
    paddingTop: space[6],
  },
});
