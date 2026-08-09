import assert from 'node:assert/strict';
import test from 'node:test';
import * as v from 'valibot';
import { decodeEnv } from './04-workers-env.ts';

test('Workers Bindingsを検証する', () => {
  assert.deepEqual(
    decodeEnv({
      API_BASE_URL: 'https://api.example.com',
      LOG_LEVEL: 'warn',
    }),
    {
      API_BASE_URL: 'https://api.example.com',
      LOG_LEVEL: 'warn',
    },
  );
});

test('LOG_LEVELを省略するとinfoを使う', () => {
  assert.deepEqual(decodeEnv({ API_BASE_URL: 'https://api.example.com' }), {
    API_BASE_URL: 'https://api.example.com',
    LOG_LEVEL: 'info',
  });
});

test('不正なURLを拒否する', () => {
  assert.throws(
    () => decodeEnv({ API_BASE_URL: 'not-a-url' }),
    (error: unknown) => v.isValiError(error),
  );
});
