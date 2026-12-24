import React, { useState } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Screen } from '@omnistore/ui';
import { AuthStackParamList } from '../navigation/AuthNavigator';
import { useRegisterMutation } from '../hooks/useAuthMutations';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export function RegisterScreen({ navigation }: Props) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const {
    mutate: signUp,
    isPending,
    error,
    isSuccess,
    reset,
  } = useRegisterMutation();

  const handleRegister = () => {
    if (!firstName || !username || !email || !password) return;
    signUp({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      username: username.trim(),
      email: email.trim(),
      password,
    });
  };

  return (
    <Screen safeTop scroll>
      <View style={styles.container}>
        <Text style={styles.title}>Criar Conta</Text>
        <Text style={styles.subtitle}>
          Cadastre-se no OmniStore (demonstração da API DummyJSON)
        </Text>

        {error && <Text style={styles.errorText}>{error.message}</Text>}
        {isSuccess && (
          <Text style={styles.successText}>
            Cadastro demonstrativo concluído. O DummyJSON não salva novos
            usuários; entre com a conta de teste pela tela de login.
          </Text>
        )}

        <TextInput
          style={styles.input}
          placeholder="Nome"
          value={firstName}
          onChangeText={value => {
            if (error || isSuccess) reset();
            setFirstName(value);
          }}
        />

        <TextInput
          style={styles.input}
          placeholder="Sobrenome"
          value={lastName}
          onChangeText={value => {
            if (error || isSuccess) reset();
            setLastName(value);
          }}
        />

        <TextInput
          style={styles.input}
          placeholder="Nome de usuário"
          autoCapitalize="none"
          value={username}
          onChangeText={value => {
            if (error || isSuccess) reset();
            setUsername(value);
          }}
        />

        <TextInput
          style={styles.input}
          placeholder="E-mail"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={value => {
            if (error || isSuccess) reset();
            setEmail(value);
          }}
        />

        <TextInput
          style={styles.input}
          placeholder="Senha"
          secureTextEntry
          value={password}
          onChangeText={value => {
            if (error || isSuccess) reset();
            setPassword(value);
          }}
        />

        <TouchableOpacity
          style={[styles.button, isPending && styles.buttonDisabled]}
          onPress={handleRegister}
          disabled={isPending}
        >
          {isPending ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.buttonText}>Finalizar Cadastro</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.linkContainer}
          onPress={() => {
            reset();
            navigation.goBack();
          }}
        >
          <Text style={styles.linkText}>Já tem uma conta? Faça login</Text>
        </TouchableOpacity>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 24,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    padding: 14,
    fontSize: 16,
    marginBottom: 14,
    color: '#111827',
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  linkContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  linkText: {
    color: '#4B5563',
    fontSize: 15,
  },
  errorText: {
    color: '#DC2626',
    backgroundColor: '#FEE2E2',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    textAlign: 'center',
  },
  successText: {
    color: '#166534',
    backgroundColor: '#DCFCE7',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    textAlign: 'center',
  },
});
