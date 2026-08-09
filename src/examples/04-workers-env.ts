import * as v from 'valibot';
import { isMain } from './_main.ts';

export const EnvSchema = v.object({
  API_BASE_URL: v.pipe(
    v.string('API_BASE_URLが設定されていません'),
    v.url('API_BASE_URLの形式が正しくありません'),
  ),
  LOG_LEVEL: v.optional(
    v.picklist(['debug', 'info', 'warn', 'error']),
    'info',
  ),
});

export type AppEnv = v.InferOutput<typeof EnvSchema>;

/** WorkersのBindingsなどをアプリケーションの入口で検証します。 */
export function decodeEnv(bindings: unknown): AppEnv {
  return v.parse(EnvSchema, bindings);
}

if (isMain(import.meta.url)) {
  console.log('\n--- Case 04: Workers Bindings ---');

  console.log(
    '検証済み設定:',
    decodeEnv({
      API_BASE_URL: 'https://api.example.com',
      LOG_LEVEL: 'debug',
    }),
  );

  console.log(
    'デフォルト値:',
    decodeEnv({ API_BASE_URL: 'https://api.example.com' }),
  );

  try {
    decodeEnv({ API_BASE_URL: 'not-a-url' });
  } catch (error) {
    if (v.isValiError(error)) {
      console.log('設定エラー:', error.issues[0]?.message);
    }
  }
}
