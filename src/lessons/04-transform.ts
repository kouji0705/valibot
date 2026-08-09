import * as v from 'valibot';

console.log('\n--- Lesson 04: 変換・省略・デフォルト ---');

const SearchParamsSchema = v.object({
  query: v.pipe(v.string(), v.trim(), v.minLength(1)),
  page: v.optional(
    v.pipe(
      v.string(),
      v.transform((value) => Number(value)),
      v.integer(),
      v.minValue(1),
    ),
    '1',
  ),
});

type SearchParamsInput = v.InferInput<typeof SearchParamsSchema>;
type SearchParamsOutput = v.InferOutput<typeof SearchParamsSchema>;

const input: SearchParamsInput = { query: '  valibot  ' };
const output: SearchParamsOutput = v.parse(SearchParamsSchema, input);

console.log('入力:', input);
console.log('出力:', output); // query は trim 済み、page は number の 1

// Try: page: '3' と page: 'zero' をそれぞれ追加する。
