import { z } from "zod";

export function parseEnv<TShape extends z.ZodRawShape>(
  schemaShape: TShape,
  values: Record<string, string | undefined>,
) {
  return z.object(schemaShape).parse(values);
}


