import type { LoginPayload, RegisterPayload } from '../../shared/types/auth';
import type { FormErrors } from './useFormFields';

export function validateLogin({
  username,
  password,
}: LoginPayload): FormErrors<keyof LoginPayload> {
  return {
    username: username.trim() ? undefined : 'Digite seu usuário.',
    password: password.trim() ? undefined : 'Digite sua senha.',
  };
}

function usernameError(username: string): string | undefined {
  if (!username) return 'Escolha um nome de usuário.';
  if (/\s/.test(username)) return 'Tire os espaços, como em anasouza.';
  return undefined;
}

// Só o que dá para explicar ao usuário; quem valida de fato é o servidor.
function emailError(email: string): string | undefined {
  if (!email) return 'Digite seu e-mail.';
  if (!/^[^\s@]+@[^\s@]+$/.test(email)) {
    return 'Confira o @, como em ana@exemplo.com.';
  }
  if (!/@[^@]+\.[^@.]{2,}$/.test(email)) {
    return 'Falta o final do endereço, como .com ou .com.br.';
  }
  return undefined;
}

export function validateRegister({
  firstName,
  username,
  email,
  password,
}: RegisterPayload): FormErrors<keyof RegisterPayload> {
  return {
    firstName: firstName.trim() ? undefined : 'Digite seu nome.',
    username: usernameError(username.trim()),
    email: emailError(email.trim()),
    password: password.trim() ? undefined : 'Crie uma senha.',
  };
}
