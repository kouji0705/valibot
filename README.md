# Valibot Learning Lab

Valibot を TypeScript で**実際に動かしながら**学ぶ、小さな教材です。

## まず動かす

```bash
npm run lesson:01
```

全レッスンを一度に動かす場合:

```bash
npm run lessons
```

コードを編集したあとは、型エラーも確認します。

```bash
npm run check
```

## 学習ルート

| 順番 | ファイル | テーマ | 実行コマンド |
| --- | --- | --- | --- |
| 1 | `src/lessons/01-first-schema.ts` | schema、parse、safeParse | `npm run lesson:01` |
| 2 | `src/lessons/02-object-and-pipe.ts` | object、pipe、型推論 | `npm run lesson:02` |
| 3 | `src/lessons/03-errors.ts` | issues、flatten、エラー文 | `npm run lesson:03` |
| 4 | `src/lessons/04-transform.ts` | transform、optional、default | `npm run lesson:04` |
| 5 | `src/lessons/05-variant.ts` | variant（判別可能 Union） | `npm run lesson:05` |
| 6 | `src/lessons/06-practical-api.ts` | API 境界で unknown を検証 | `npm run lesson:06` |

各ファイルは上から読める短いサンプルです。まず実行し、入力値を壊したり制約値を変えたりして、結果がどう変わるか観察してください。

## 覚えるべき中心イメージ

TypeScript の型は実行時には消えます。一方 Valibot の schema は実行時に `unknown` を検査し、成功後の値に TypeScript の型を与えます。

```text
外部データ (unknown) → Valibot schema → 検証済み・型付きデータ
```

- `v.parse`: 失敗時に例外を投げる
- `v.safeParse`: 成否を値として返す
- `v.pipe`: schema に検証・変換を順番につなぐ
- `v.InferOutput`: schema から出力型を作る
- `v.flatten`: issue をフォーム等で扱いやすい形にする

## 演習

`src/exercises/profile.ts` の `TODO` を埋めます。

```bash
npm run exercise
npm run check
```

目標は次の入力だけが成功するプロフィール schema を作ることです。

- `name`: 前後の空白を除去したあと 2〜30 文字
- `email`: メールアドレス
- `age`: 18 以上の整数
- `role`: `user` または `admin`
- `bio`: 省略可能、最大 160 文字

詰まったら `src/exercises/profile.solution.ts` と見比べられます。

## 次に試すこと

1. 各レッスンの `input` を変更して失敗ケースを作る
2. 日本語のカスタムエラーメッセージを追加する
3. 演習 schema に URL やタグ配列を追加する
4. 自分の API レスポンスやフォーム入力を `unknown` として検証する

公式資料: [Valibot Guides](https://valibot.dev/guides/)、[API Reference](https://valibot.dev/api/)
