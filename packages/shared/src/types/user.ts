export type UserRole = 'CUSTOMER' | 'ADMIN' | 'SUPER_ADMIN'

export interface User {
  id: string
  name: string
  email: string
  phone?: string
  role: UserRole
  tags: string[]
  createdAt: string
  updatedAt: string
}

export interface Address {
  id: string
  userId: string
  label: string
  street: string
  number: string
  complement?: string
  neighborhood: string
  city: string
  state: string
  zipCode: string
  isDefault: boolean
}

export interface AuthTokens {
  accessToken: string
  refreshToken: string
  user: User
}
