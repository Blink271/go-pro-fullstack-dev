export type UserRole = 'ADMIN' | 'MEMBER';

export interface TokenPayload {
  userId: string;
  role: UserRole;
}

export interface RefreshTokenPayload {
  userId: string;
  tokenId: string;
}