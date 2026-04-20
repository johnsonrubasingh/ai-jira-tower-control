import { Injectable } from "@nestjs/common";
import { createClient } from "@supabase/supabase-js";

import { apiEnv } from "../env";

@Injectable()
export class SupabaseService {
  readonly admin = createClient(apiEnv.SUPABASE_URL, apiEnv.SUPABASE_SERVICE_ROLE_KEY, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}


