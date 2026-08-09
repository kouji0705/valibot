import assert from 'node:assert/strict';
import test from 'node:test';
import * as v from 'valibot';
import { decodeTodo } from './02-api-response.ts';

test('APIレスポンスを検証して未知のキーを除去する', () => {
  const todo = decodeTodo({
    id: 1,
    title: 'Valibotを試す',
    completed: false,
    extra: '出力には含まれない',
  });

  assert.deepEqual(todo, {
    id: 1,
    title: 'Valibotを試す',
    completed: false,
  });
});

test('契約違反のAPIレスポンスではValiErrorを投げる', () => {
  assert.throws(
    () => decodeTodo({ id: 1, title: 'Todo', completed: 'false' }),
    (error: unknown) => v.isValiError(error),
  );
});
