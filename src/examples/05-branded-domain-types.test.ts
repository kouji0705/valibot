import assert from 'node:assert/strict';
import test from 'node:test';
import * as v from 'valibot';
import {
  createEmailAddress,
  createOrderId,
  createUserId,
  findUser,
  type OrderId,
  type UserId,
} from './05-branded-domain-types.ts';

test('検証済みのUserIdをドメイン関数へ渡せる', () => {
  const userId = createUserId('550e8400-e29b-41d4-a716-446655440000');
  assert.equal(
    findUser(userId),
    'User 550e8400-e29b-41d4-a716-446655440000 を検索します',
  );
});

test('ブランド型でも実行時の値はstringのまま', () => {
  const userId = createUserId('550e8400-e29b-41d4-a716-446655440000');
  assert.equal(typeof userId, 'string');
});

test('メールアドレスを正規化してブランドを付ける', () => {
  assert.equal(
    createEmailAddress('  USER@example.com  '),
    'user@example.com',
  );
});

test('不正なUUIDを拒否する', () => {
  assert.throws(
    () => createUserId('not-a-uuid'),
    (error: unknown) => v.isValiError(error),
  );
});

function typeCheckBrands(userId: UserId, orderId: OrderId): void {
  findUser(userId);
  // @ts-expect-error OrderIdをUserIdとして扱うことはできない
  findUser(orderId);
}

// 型チェック用関数が未使用として扱われないように参照だけ保持します。
void typeCheckBrands;
void createOrderId;
