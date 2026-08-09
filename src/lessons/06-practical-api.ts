import * as v from 'valibot';

console.log('\n--- Lesson 06: API 境界で検証する ---');

const TodoSchema = v.object({
  id: v.pipe(v.number(), v.integer(), v.minValue(1)),
  title: v.pipe(v.string(), v.minLength(1)),
  completed: v.boolean(),
});

type Todo = v.InferOutput<typeof TodoSchema>;

// fetch(...).json() のような外部データは、信用せず unknown として扱います。
function decodeTodo(data: unknown): Todo {
  return v.parse(TodoSchema, data);
}

const simulatedApiResponse: unknown = {
  id: 1,
  title: 'Valibotを試す',
  completed: false,
  unexpectedServerField: 'object は既定で未知のキーを出力から除きます',
};

const todo = decodeTodo(simulatedApiResponse);
console.log('アプリで安全に使える値:', todo);

// Try: completed を 'false' に変え、API の契約違反を検出する。
