import 'server-only'
import { neon, type NeonQueryFunction } from '@neondatabase/serverless'

const databaseUrl = process.env.DATABASE_URL

const sql: NeonQueryFunction<false, false> = databaseUrl
  ? neon(databaseUrl)
  : (async () => {
      throw new Error('DATABASE_URL must be configured before database access')
    }) as unknown as NeonQueryFunction<false, false>

export default sql
