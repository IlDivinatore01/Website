import { t } from 'elysia';

export const BioSchema = t.Object({
  fullName: t.String({ example: 'Your Full Name' }),
  tagline: t.String({ example: 'Passionate Full-Stack Developer & Tech Enthusiast' }),
  summary: t.String({ example: 'A brief professional summary highlighting key skills and experiences.' }),
  profileImageUrl: t.Optional(t.String({example: 'https://example.com/images/profile.jpg'}))
});

// Infer TypeScript type directly from the schema
export type Bio = typeof BioSchema.static;