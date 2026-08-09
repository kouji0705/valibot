import * as v from 'valibot';
import { isMain } from './_main.ts';

export const UserIdSchema = v.pipe(
  v.string(),
  v.uuid('UserIdはUUID形式で指定してください'),
  v.brand('UserId'),
);

export const OrderIdSchema = v.pipe(
  v.string(),
  v.uuid('OrderIdはUUID形式で指定してください'),
  v.brand('OrderId'),
);

export const EmailAddressSchema = v.pipe(
  v.string(),
  v.trim(),
  v.email('メールアドレスの形式が正しくありません'),
  v.toLowerCase(),
  v.brand('EmailAddress'),
);

export type UserId = v.InferOutput<typeof UserIdSchema>;
export type OrderId = v.InferOutput<typeof OrderIdSchema>;
export type EmailAddress = v.InferOutput<typeof EmailAddressSchema>;

export function createUserId(input: unknown): UserId {
  return v.parse(UserIdSchema, input);
}

export function createOrderId(input: unknown): OrderId {
  return v.parse(OrderIdSchema, input);
}

export function createEmailAddress(input: unknown): EmailAddress {
  return v.parse(EmailAddressSchema, input);
}

export function findUser(id: UserId): string {
  return `User ${id} を検索します`;
}

if (isMain(import.meta.url)) {
  console.log('\n--- Case 05: DDDのブランド型 ---');

  const userId = createUserId('550e8400-e29b-41d4-a716-446655440000');
  const orderId = createOrderId('550e8400-e29b-41d4-a716-446655440001');
  const email = createEmailAddress('  USER@example.com  ');

  console.log(findUser(userId));
  console.log('OrderId:', orderId);
  console.log('正規化したEmailAddress:', email);
  console.log('実行時の型:', typeof userId, typeof email);

  // findUser(orderId);
  // ↑ コメントを外すと、OrderIdをUserIdへ渡せないため型エラーになります。
}
