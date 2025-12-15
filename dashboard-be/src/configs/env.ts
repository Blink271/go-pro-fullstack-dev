import dotenv from 'dotenv'

dotenv.config()

function getEnv(key: string): string {
  const value = process.env[key]

  if (!value) {
    throw new Error(`Missing environment variable: ${key}`)
  }

  return value
}

export const env = {
  nodeEnv: getEnv('NODE_ENV'),
  port: Number(getEnv('PORT')),
  mongoUri: getEnv('DB_CONNECTION_STRING'),
  jwtSecret: getEnv('JWT_SECRET')
}