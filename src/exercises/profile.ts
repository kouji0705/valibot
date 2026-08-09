import * as v from 'valibot';

console.log('\n--- Exercise: Profile schema ---');

// TODO: README の要件を満たす schema に書き換えてください。
// ヒント: object, pipe, string, trim, minLength, maxLength,
//         email, number, integer, minValue, picklist, optional
const ProfileSchema = v.object({
  name: v.string(),
});

const samples: unknown[] = [
  {
    name: '  Hana  ',
    email: 'hana@example.com',
    age: 22,
    role: 'user',
    bio: 'Valibotを学習中です。',
  },
  {
    name: 'A',
    email: 'invalid',
    age: 17.5,
    role: 'owner',
    bio: 'x'.repeat(161),
  },
];

for (const sample of samples) {
  const result = v.safeParse(ProfileSchema, sample);
  if (result.success) {
    console.log('OK:', result.output);
  } else {
    console.log('NG:', v.flatten<typeof ProfileSchema>(result.issues));
  }
}
