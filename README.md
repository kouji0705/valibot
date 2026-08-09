# Valibot Learning Lab

ValibotをTypeScriptで実際に動かしながら学ぶサンプル集です。

## ユースケース

実装と対応するテストは`src/examples`にあります。

| 番号 | ユースケース | 実装を実行 | テストを実行 |
| --- | --- | --- | --- |
| 01 | フォーム入力と`safeParse` | `npm run example:01` | `npm run test:01` |
| 02 | APIレスポンスの検証 | `npm run example:02` | `npm run test:02` |
| 03 | クエリパラメータの変換 | `npm run example:03` | `npm run test:03` |
| 04 | Workers Bindingsの検証 | `npm run example:04` | `npm run test:04` |
| 05 | DDDのブランド型 | `npm run example:05` | `npm run test:05` |
| 06 | `variant`による判別可能Union | `npm run example:06` | `npm run test:06` |

## 1つずつテストする

例えば、フォームValidationのテストだけを実行する場合:

```bash
npm run test:01
```

テストファイルを直接指定することもできます。

```bash
node --test src/examples/01-form-validation.test.ts
```

さらに、テスト名を指定して1件だけ実行できます。

```bash
node --test \
  --test-name-pattern '^正しいフォーム入力を検証できる$' \
  src/examples/01-form-validation.test.ts
```

## まとめて実行する

すべてのサンプルを実行:

```bash
npm run examples
```

すべてのテストを実行:

```bash
npm test
```

型チェック:

```bash
npm run check
```

## 覚えるべき中心イメージ

TypeScriptの型は実行時には消えます。一方、ValibotのSchemaは実行時に`unknown`を検査し、成功後の値にTypeScriptの型を与えます。

```text
外部データ（unknown）→ Valibot Schema → 検証済み・型付きデータ
```

- `v.parse`：失敗時に例外を投げる
- `v.safeParse`：成否を値として返す
- `v.pipe`：Schemaに検証・変換を順番につなぐ
- `v.InferOutput`：Schemaから出力型を作る
- `v.flatten`：issueをフォームなどで扱いやすい形にする
- `v.brand`：検証済みの出力にドメイン上の型を付ける
