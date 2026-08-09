import assert from 'node:assert/strict';
import test from 'node:test';
import * as v from 'valibot';
import {
  decodeNotification,
  describeNotification,
} from './06-variant.ts';

test('email通知を検証して処理できる', () => {
  const notification = decodeNotification({
    type: 'email',
    address: 'team@example.com',
  });
  assert.equal(
    describeNotification(notification),
    'メール送信先: team@example.com',
  );
});

test('sms通知を検証して処理できる', () => {
  const notification = decodeNotification({
    type: 'sms',
    phone: '+819012345678',
  });
  assert.equal(describeNotification(notification), 'SMS送信先: +819012345678');
});

test('未定義の通知タイプを拒否する', () => {
  assert.throws(
    () => decodeNotification({ type: 'push', token: 'device-token' }),
    (error: unknown) => v.isValiError(error),
  );
});
