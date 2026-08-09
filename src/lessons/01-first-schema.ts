import * as v from 'valibot';

console.log('\n--- Lesson 01: 最初の schema ---');

const EmailSchema = v.pipe(v.string(), v.email());

// parse は失敗時に ValiError を投げます。
const email = v.parse(EmailSchema, 'learner@example.com');
console.log('parse 成功:', email);

// safeParse は例外ではなく、判別可能な結果を返します。
const result = v.safeParse(EmailSchema, 'not-an-email');

if (result.success) {
  console.log('safeParse 成功:', result.output);
} else {
  console.log('safeParse 失敗:', result.issues[0]?.message);
}

// Try: 'not-an-email' を正しいメールアドレスに変えて再実行する。
