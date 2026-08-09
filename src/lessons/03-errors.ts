import * as v from 'valibot';

console.log('\n--- Lesson 03: エラーを扱う ---');

const SignupSchema = v.object({
  email: v.pipe(v.string(), v.email('有効なメールアドレスを入力してください')),
  password: v.pipe(
    v.string(),
    v.minLength(8, 'パスワードは8文字以上です'),
    v.regex(/[0-9]/, '数字を1文字以上含めてください'),
  ),
});

const result = v.safeParse(SignupSchema, {
  email: 'wrong',
  password: 'short',
});

if (!result.success) {
  console.log('issue 一覧:');
  for (const issue of result.issues) {
    const path = issue.path?.map((item) => String(item.key)).join('.') ?? '(root)';
    console.log(`- ${path}: ${issue.message}`);
  }

  console.log('flatten したエラー:', v.flatten<typeof SignupSchema>(result.issues));
}

// Try: password を 'long-enough' にする。どのエラーが残るだろう？
