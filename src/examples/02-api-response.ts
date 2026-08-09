import * as v from 'valibot';
import { isMain } from './_main.ts';

export const TodoSchema = v.object({
  id: v.pipe(v.number(), v.integer(), v.minValue(1)),
  title: v.pipe(v.string(), v.minLength(1)),
  completed: v.boolean(),
});

export type Todo = v.InferOutput<typeof TodoSchema>;

/** APIレスポンスが契約違反なら処理を中断するためparseを使います。 */
export function decodeTodo(data: unknown): Todo {
  return v.parse(TodoSchema, data);
}

if (isMain(import.meta.url)) {
  console.log('\n--- Case 02: APIレスポンス ---');

  const response: unknown = {
    id: 1,
    title: 'Valibotを試す',
    completed: false,
    unexpectedServerField: 'objectでは未知のキーが出力から除かれます',
  };

  console.log('検証済みレスポンス:', decodeTodo(response));

  try {
    decodeTodo({ id: 1, title: '壊れたレスポンス', completed: 'false' });
  } catch (error) {
    if (v.isValiError(error)) {
      console.log('契約違反:', error.issues[0]?.message);
    }
  }
}
