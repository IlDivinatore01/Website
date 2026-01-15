import { t } from 'elysia';

export const SkillSchema = t.Object({
  id: t.String({ example: 'skill-001' }),
  name: t.String({ example: 'TypeScript' }),
  proficiency: t.Optional(t.Numeric({ minimum: 1, maximum: 5, example: 4, description: 'Proficiency level from 1 (Beginner) to 5 (Expert)' })),
  category: t.Optional(t.String({ example: 'Programming Languages', description: 'e.g., Frontend, Backend, DevOps, Language' }))
});

// Infer TypeScript type directly from the schema
export type Skill = typeof SkillSchema.static;

// Schema for an array of skills, for API response
export const SkillsArraySchema = t.Array(SkillSchema);