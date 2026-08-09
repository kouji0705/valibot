import * as v from 'valibot';
import { isMain } from './_main.ts';

export const SearchParamsSchema = v.object({
  query: v.pipe(
    v.string(),
    v.trim(),
    v.minLength(1, '検索キーワードを入力してください'),
  ),
  page: v.optional(
    v.pipe(
      v.string(),
      v.transform((value) => Number(value)),
      v.integer('ページ番号は整数で指定してください'),
      v.minValue(1, 'ページ番号は1以上です'),
    ),
    '1',
  ),
});

export type SearchParamsInput = v.InferInput<typeof SearchParamsSchema>;
export type SearchParams = v.InferOutput<typeof SearchParamsSchema>;

export function parseSearchParams(input: unknown): SearchParams {
  return v.parse(SearchParamsSchema, input);
}

if (isMain(import.meta.url)) {
  console.log('\n--- Case 03: クエリパラメータの変換 ---');

  for (const input of [
    { query: '  valibot  ', page: '3' },
    { query: 'default page' },
  ]) {
    console.log('入力:', input);
    console.log('出力:', parseSearchParams(input));
  }

  try {
    parseSearchParams({ query: 'valibot', page: 'zero' });
  } catch (error) {
    if (v.isValiError(error)) {
      console.log('変換後の検証に失敗:', error.issues[0]?.message);
    }
  }
}
