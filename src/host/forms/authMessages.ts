/** Troca a falha do login ou do cadastro por algo que diga o que fazer. */
export function authErrorMessage(error: Error): string {
  // O fetch do React Native rejeita com TypeError quando não há conexão.
  if (error instanceof TypeError) {
    return 'Sem conexão com o servidor. Confira a rede e tente de novo.';
  }
  // Texto que a DummyJSON devolve para usuário ou senha errados.
  if (error.message === 'Invalid credentials') {
    return 'Usuário ou senha não conferem. Corrija e tente de novo, ou use a conta de demonstração.';
  }
  return `Não deu certo. Tente de novo em instantes. Resposta do servidor: ${error.message}`;
}
