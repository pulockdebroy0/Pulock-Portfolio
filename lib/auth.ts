import { jwtVerify, SignJWT } from 'jose'
import crypto from 'crypto'

const SCRYPT_KEY_LENGTH = 64
const SCRYPT_OPTIONS = { N: 1 << 15, r: 8, p: 1, maxmem: 64 * 1024 * 1024 }

function getSecret() {
  const value = process.env.ADMIN_SECRET
  if (!value || value.length < 32) {
    throw new Error('ADMIN_SECRET must be configured with at least 32 characters')
  }
  return new TextEncoder().encode(value)
}

function legacyPasswordHash(password: string) {
  const secret = process.env.ADMIN_SECRET
  if (!secret) throw new Error('ADMIN_SECRET is not configured')
  return crypto.createHash('sha256').update(password + secret).digest('hex')
}

function equalHex(actual: string, expected: string) {
  if (!/^[a-f0-9]+$/i.test(actual) || !/^[a-f0-9]+$/i.test(expected)) return false
  const actualBytes = Buffer.from(actual, 'hex')
  const expectedBytes = Buffer.from(expected, 'hex')
  return actualBytes.length === expectedBytes.length && crypto.timingSafeEqual(actualBytes, expectedBytes)
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex')
  const derivedKey = crypto.scryptSync(password, salt, SCRYPT_KEY_LENGTH, SCRYPT_OPTIONS).toString('hex')
  return `$scrypt$${salt}$${derivedKey}`
}

export function verifyPassword(password: string, hash: string): boolean {
  const match = /^\$scrypt\$([a-f0-9]{32})\$([a-f0-9]{128})$/i.exec(hash)
  if (match) {
    const derivedKey = crypto.scryptSync(password, match[1], SCRYPT_KEY_LENGTH, SCRYPT_OPTIONS).toString('hex')
    return equalHex(derivedKey, match[2])
  }

  if (/^[a-f0-9]{64}$/i.test(hash)) {
    return equalHex(legacyPasswordHash(password), hash)
  }

  return false
}

export function passwordNeedsRehash(hash: string) {
  return !hash.startsWith('$scrypt$')
}

export async function generateToken(userId: string, email: string): Promise<string> {
  return new SignJWT({ email })
    .setProtectedHeader({ alg: 'HS256', typ: 'JWT' })
    .setSubject(String(userId))
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(getSecret())
}

export async function getCurrentUser(request: Request) {
  const token = request.headers.get('cookie')?.match(/(?:^|;\s*)admin_token=([^;]+)/)?.[1]
  if (!token) return null
  try {
    const { payload } = await jwtVerify(token, getSecret())
    return payload.sub ? { id: payload.sub, email: typeof payload.email === 'string' ? payload.email : undefined } : null
  } catch {
    return null
  }
}

export function isValidSetupSecret(candidate: string | null, configured = process.env.ADMIN_SECRET) {
  if (!candidate || !configured || configured.length < 32) return false
  const candidateBytes = Buffer.from(candidate)
  const configuredBytes = Buffer.from(configured)
  return candidateBytes.length === configuredBytes.length && crypto.timingSafeEqual(candidateBytes, configuredBytes)
}

export function authCookie(token: string) {
  const isDevelopment = process.env.NODE_ENV === 'development'

  return {
    name: 'admin_token',
    value: token,
    httpOnly: true,
    secure: isDevelopment || process.env.NODE_ENV === 'production',
    sameSite: isDevelopment ? ('none' as const) : ('lax' as const),
    maxAge: 7 * 24 * 60 * 60,
    path: '/',
  }
}

export function clearAuthCookie() {
  return { ...authCookie(''), maxAge: 0 }
}
