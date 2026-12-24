import React from 'react';
import { Keyboard, StyleSheet, useWindowDimensions, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  AppBar,
  Button,
  FormScreen,
  LARGE_FONT_SCALE,
  space,
  TextField,
} from '@omnistore/ui';
import { Notice } from '../components/Notice';
import { authErrorMessage } from '../forms/authMessages';
import { validateRegister } from '../forms/authValidation';
import { useFormFields } from '../forms/useFormFields';
import { useRegisterMutation } from '../hooks/useAuthMutations';
import { AuthStackParamList } from '../navigation/AuthNavigator';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export function RegisterScreen({ navigation }: Props) {
  const {
    mutate: signUp,
    isPending,
    error,
    isSuccess,
    reset,
  } = useRegisterMutation();
  const form = useFormFields({
    fields: ['firstName', 'lastName', 'username', 'email', 'password'],
    validate: validateRegister,
    onEdit: () => {
      if (error || isSuccess) reset();
    },
  });
  const stacked = useWindowDimensions().fontScale > LARGE_FONT_SCALE;
  const half = stacked ? undefined : styles.half;

  const submit = () => {
    if (isPending || isSuccess) return;
    form.submit(({ firstName, lastName, username, email, password }) => {
      // Sem o teclado, o aviso de erro do servidor não fica escondido atrás dele.
      Keyboard.dismiss();
      signUp({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        username: username.trim(),
        email: email.trim(),
        password,
      });
    });
  };

  const goToLogin = () => {
    reset();
    navigation.goBack();
  };

  return (
    <FormScreen header={<AppBar title="Criar conta" onBack={goToLogin} />}>
      <View style={styles.fields}>
        <View style={[styles.names, !stacked && styles.sideBySide]}>
          <TextField
            {...form.bind('firstName')}
            label="Nome"
            autoComplete="name-given"
            returnKeyType="next"
            submitBehavior="submit"
            onSubmitEditing={() => form.focus('lastName')}
            style={half}
          />
          <TextField
            {...form.bind('lastName')}
            label="Sobrenome (opcional)"
            autoComplete="name-family"
            returnKeyType="next"
            submitBehavior="submit"
            onSubmitEditing={() => form.focus('username')}
            style={half}
          />
        </View>
        <TextField
          {...form.bind('username')}
          label="Nome de usuário"
          helper="Sem espaços. Você usa para entrar."
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="username-new"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => form.focus('email')}
        />
        <TextField
          {...form.bind('email')}
          label="E-mail"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => form.focus('password')}
        />
        <TextField
          {...form.bind('password')}
          label="Senha"
          helper="Toque no olho para conferir antes de enviar."
          secure
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="new-password"
          returnKeyType="done"
          onSubmitEditing={submit}
        />
      </View>

      <Notice
        tone="info"
        message="Demonstração: a DummyJSON não salva o cadastro. Para entrar, use a conta de teste."
      />
      <Notice
        tone="danger"
        message={error ? authErrorMessage(error) : undefined}
      />
      <Notice
        tone="success"
        message={
          isSuccess
            ? 'Cadastro demonstrativo concluído. Entre com a conta de teste.'
            : undefined
        }
      />

      <View style={styles.footer}>
        <Button
          label={isSuccess ? 'Voltar para o login' : 'Criar conta'}
          size="lg"
          loading={isPending}
          onPress={isSuccess ? goToLogin : submit}
          testID="register-submit"
        />
      </View>
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  fields: { gap: space[4] },
  names: { gap: space[3] },
  sideBySide: { flexDirection: 'row', alignItems: 'flex-start' },
  half: { flex: 1 },
  // Vai para a base da tela quando sobra espaço.
  footer: { marginTop: 'auto', paddingTop: space[6] },
});
