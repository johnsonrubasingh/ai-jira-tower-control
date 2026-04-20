import { parseEnv } from "@control-tower/config";
import { z } from "zod";

export const apiEnv = parseEnv(
  {
    API_PORT: z.coerce.number().default(4000),
    API_PREFIX: z.string().default("api"),
    API_ALLOWED_ORIGINS: z.string().default("http://localhost:3000"),
    SUPABASE_URL: z.string().url(),
    SUPABASE_ANON_KEY: z.string().min(1),
    SUPABASE_SERVICE_ROLE_KEY: z.string().min(1),
    SUPABASE_JWT_SECRET: z.string().min(1),
    DATABASE_URL: z.string().min(1),
    JIRA_CLIENT_ID: z.string().min(1),
    JIRA_CLIENT_SECRET: z.string().min(1),
    JIRA_REDIRECT_URI: z.string().url(),
    OPENAI_API_KEY: z.string().min(1),
    OPENAI_MODEL: z.string().default("openai/gpt-5.4"),
    AUTH_MODE: z.enum(["demo", "supabase"]).default("demo"),
    DEMO_OWNER_EMAIL: z.string().email(),
    CRON_SHARED_SECRET: z.string().min(1),
  },
  process.env,
);


