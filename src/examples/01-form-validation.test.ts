import assert from 'node:assert/strict';
import test from 'node:test';
import * as v from 'valibot';
import {
  SignupSchema,
  validateSignup,
} from './01-form-validation.ts';

test('正しいフォーム入力を検証できる', () => {
  const result = validateSignup({
    email: 'learner@example.com',
    password: 'password1',
  });

  assert.equal(result.success, true);
  if (result.success) {
    assert.deepEqual(result.output, {
      email: 'learner@example.com',
      password: 'password1',
    });
  }
});

test('項目ごとのフォームエラーを取得できる', () => {
  const result = validateSignup({ email: 'wrong', password: 'short' });

  assert.equal(result.success, false);
  if (!result.success) {
    const errors = v.flatten<typeof SignupSchema>(result.issues);
    assert.deepEqual(errors.nested?.email, [
      '有効なメールアドレスを入力してください',
    ]);
    assert.deepEqual(errors.nested?.password, [
      'パスワードは8文字以上です',
      '数字を1文字以上含めてください',
    ]);
  }
});
