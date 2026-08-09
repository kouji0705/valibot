import * as v from 'valibot';

console.log('\n--- Lesson 05: variant ---');

const NotificationSchema = v.variant('type', [
  v.object({
    type: v.literal('email'),
    address: v.pipe(v.string(), v.email()),
  }),
  v.object({
    type: v.literal('sms'),
    phone: v.pipe(v.string(), v.regex(/^\+?[0-9]{10,15}$/)),
  }),
]);

type Notification = v.InferOutput<typeof NotificationSchema>;

function describe(notification: Notification): string {
  // type によって、TypeScript も残りのプロパティを絞り込みます。
  if (notification.type === 'email') {
    return `メール送信先: ${notification.address}`;
  }
  return `SMS送信先: ${notification.phone}`;
}

const notification = v.parse(NotificationSchema, {
  type: 'email',
  address: 'team@example.com',
});

console.log(describe(notification));

// Try: SMS の入力に差し替える。次に type: 'push' を試す。
