import * as v from 'valibot';
import { isMain } from './_main.ts';

export const NotificationSchema = v.variant('type', [
  v.object({
    type: v.literal('email'),
    address: v.pipe(v.string(), v.email()),
  }),
  v.object({
    type: v.literal('sms'),
    phone: v.pipe(v.string(), v.regex(/^\+?[0-9]{10,15}$/)),
  }),
]);

export type Notification = v.InferOutput<typeof NotificationSchema>;

export function decodeNotification(input: unknown): Notification {
  return v.parse(NotificationSchema, input);
}

export function describeNotification(notification: Notification): string {
  if (notification.type === 'email') {
    return `メール送信先: ${notification.address}`;
  }
  return `SMS送信先: ${notification.phone}`;
}

if (isMain(import.meta.url)) {
  console.log('\n--- Case 06: 判別可能Union ---');

  for (const input of [
    { type: 'email', address: 'team@example.com' },
    { type: 'sms', phone: '+819012345678' },
  ]) {
    console.log(describeNotification(decodeNotification(input)));
  }

  try {
    decodeNotification({ type: 'push', token: 'device-token' });
  } catch (error) {
    if (v.isValiError(error)) {
      console.log('未定義の通知:', error.issues[0]?.message);
    }
  }
}
