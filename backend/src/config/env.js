import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const envSchema = z.object({
  PORT: z.string().default('5000'),
  SUPABASE_URL: z.string().optional().default('https://example.supabase.co'),
  SUPABASE_SERVICE_ROLE_KEY: z.string().optional().default('mock-service-role-key'),
  JWT_ACCESS_SECRET: z.string().default('safeeye_jwt_access_super_secret_key_2026'),
  JWT_REFRESH_SECRET: z.string().default('safeeye_jwt_refresh_super_secret_key_2026'),
  JWT_ACCESS_EXPIRY: z.string().default('15m'),
  JWT_REFRESH_EXPIRY: z.string().default('7d'),
  ANTHROPIC_API_KEY: z.string().optional().default(''),
  CORS_ORIGIN: z.string().default('http://localhost:5173'),
});

const _env = envSchema.safeParse(process.env);

if (!_env.success) {
  console.error('❌ Environment Variable Validation Errors:', _env.error.format());
  process.exit(1);
}

export const env = _env.data;
