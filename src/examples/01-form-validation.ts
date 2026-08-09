import * as v from 'valibot';
import { isMain } from './_main.ts';

export const SignupSchema = v.object({
  email: v.pipe(
    v.string(),
    v.email('有効なメールアドレスを入力してください'),
  ),
  password: v.pipe(
    v.string(),
    v.minLength(8, 'パスワードは8文字以上です'),
    v.regex(/[0-9]/, '数字を1文字以上含めてください'),
  ),
});

export type Signup = v.InferOutput<typeof SignupSchema>;

/** フォーム入力は失敗も通常の分岐として扱うためsafeParseを使います。 */
export function validateSignup(input: unknown) {
  return v.safeParse(SignupSchema, input);
}

if (isMain(import.meta.url)) {
  console.log('\n--- Case 01: フォーム入力 ---');

  for (const input of [
    { email: 'wrong', password: 'short' },
    { email: 'learner@example.com', password: 'password1' },
  ]) {
    const result = validateSignup(input);

    if (result.success) {
      console.log('成功:', result.output);
    } else {
      console.log('失敗:', v.flatten<typeof SignupSchema>(result.issues));
    }
  }
}
