import { apiRequest } from '../../shared/utils/api';
import { AuthSession, LoginPayload, RegisterPayload, User } from '../../shared/types/auth';

interface DummyLoginResponse extends User {
  accessToken: string;
  refreshToken: string;
}

export const authService = {
  async login(payload: LoginPayload): Promise<AuthSession> {
    const data = await apiRequest<DummyLoginResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        username: payload.username,
        password: payload.password,
        expiresInMins: 60,
      }),
    });

    return {
      accessToken: data.accessToken,
      user: {
        id: data.id,
        username: data.username,
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
        image: data.image,
      },
    };
  },

  async register(payload: RegisterPayload): Promise<void> {
    // DummyJSON simula a criação, mas não persiste o usuário para autenticação posterior.
    await apiRequest<User>('/users/add', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
};
