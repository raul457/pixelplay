import { api } from './api'
import type { AuthTokens, User } from '@pixel-arena/shared'
import type { RegisterInput, LoginInput } from '@pixel-arena/shared'

export const authService = {
  register: (data: RegisterInput) =>
    api.post<AuthTokens>('/auth/register', data).then((r) => r.data),

  login: (data: LoginInput) =>
    api.post<AuthTokens>('/auth/login', data).then((r) => r.data),

  logout: () =>
    api.post('/auth/logout').then((r) => r.data),

  me: () =>
    api.get<User>('/auth/me').then((r) => r.data),

  refresh: (refreshToken: string) =>
    api.post<Pick<AuthTokens, 'accessToken' | 'refreshToken'>>('/auth/refresh', { refreshToken }).then((r) => r.data),
}
