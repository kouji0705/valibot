import * as v from 'valibot';

console.log('\n--- Lesson 02: object・pipe・型推論 ---');

const UserSchema = v.object({
  name: v.pipe(
    v.string('名前は文字列で入力してください'),
    v.minLength(2, '名前は2文字以上です'),
    v.maxLength(30, '名前は30文字以内です'),
  ),
  email: v.pipe(v.string(), v.email('メール形式が正しくありません')),
  age: v.pipe(v.number(), v.integer(), v.minValue(18, '18歳以上が対象です')),
});

// schema が「実行時の検証」と「静的な型」の両方の源になります。
type User = v.InferOutput<typeof UserSchema>;

const input: unknown = {
  name: 'Yuki',
  email: 'yuki@example.com',
  age: 24,
};

const user: User = v.parse(UserSchema, input);
console.log('検証済みユーザー:', user);

// Try: age を 17 や '24' にして、実行結果を確認する。
