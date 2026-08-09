import assert from 'node:assert/strict';
import test from 'node:test';
import * as v from 'valibot';
import { parseSearchParams } from './03-search-params.ts';

test('空白を除去し、pageをnumberへ変換する', () => {
  assert.deepEqual(
    parseSearchParams({ query: '  valibot  ', page: '3' }),
    { query: 'valibot', page: 3 },
  );
});

test('pageを省略するとnumberの1を出力する', () => {
  assert.deepEqual(parseSearchParams({ query: 'valibot' }), {
    query: 'valibot',
    page: 1,
  });
});

test('数値に変換できないpageを拒否する', () => {
  assert.throws(
    () => parseSearchParams({ query: 'valibot', page: 'zero' }),
    (error: unknown) => v.isValiError(error),
  );
});
