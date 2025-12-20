import jwt, { SignOptions, VerifyOptions } from 'jsonwebtoken';
import { env } from '@/config/env';
import { TokenPayload, RefreshTokenPayload } from './jwt.types';

const accessTokenOptions: SignOptions = {
  expiresIn: env.JWT_ACCESS_EXPIRES_IN as SignOptions['expiresIn'],
  issuer: 'dashboard-api',
  audience: 'dashboard-client',
  algorithm: 'HS256'
};

const refreshTokenOptions: SignOptions = {
  expiresIn: env.JWT_REFRESH_EXPIRES_IN as SignOptions['expiresIn'],
  issuer: 'dashboard-api',
  audience: 'dashboard-client',
  algorithm: 'HS256'
};

export const signAccessToken = (payload: TokenPayload) => {
  return jwt.sign(payload, env.JWT_ACCESS_SECRET, accessTokenOptions);
};

export const signRefreshToken = (payload: RefreshTokenPayload) => {
  return jwt.sign(payload, env.JWT_REFRESH_SECRET, refreshTokenOptions);
};

const verifyOptions: VerifyOptions = {
  issuer: 'dashboard-api',
  audience: 'dashboard-client',
  algorithms: ['HS256']
};

export const verifyAccessToken = (token: string) => {
  return jwt.verify(
    token,
    env.JWT_ACCESS_SECRET,
    verifyOptions
  ) as TokenPayload;
};

export const verifyRefreshToken = (token: string) => {
  return jwt.verify(
    token,
    env.JWT_REFRESH_SECRET,
    verifyOptions
  ) as RefreshTokenPayload;
};
