import * as v from 'valibot';

export const ProfileSchema = v.object({
  name: v.pipe(v.string(), v.trim(), v.minLength(2), v.maxLength(30)),
  email: v.pipe(v.string(), v.email()),
  age: v.pipe(v.number(), v.integer(), v.minValue(18)),
  role: v.picklist(['user', 'admin']),
  bio: v.optional(v.pipe(v.string(), v.maxLength(160))),
});

export type Profile = v.InferOutput<typeof ProfileSchema>;
