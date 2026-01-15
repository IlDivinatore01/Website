import { t } from 'elysia';

export const ProjectSchema = t.Object({
  id: t.String({ example: 'proj-001', description: 'Unique identifier for the project' }),
  title: t.String({ example: 'Personal Portfolio Website', minLength: 3 }),
  description: t.String({ example: 'A modern portfolio built with Bun, ElysiaJS, VueJS, and Podman.' }),
  imageUrl: t.Optional(t.String({ example: 'https://example.com/images/project-thumbnail.png' })),
  projectUrl: t.Optional(t.String({ format: 'uri', example: 'https://github.com/yourusername/your-repo' })),
  tags: t.Array(t.String({ minLength: 1 }), { example: ['bun', 'elysiajs', 'vuejs'], minItems: 1 }) // Error was here: example was missing a value
}, {
  description: "Represents a single project entry in the portfolio."
});

// Infer TypeScript type directly from the schema
export type Project = typeof ProjectSchema.static;

// Schema for an array of projects, for API response
export const ProjectsArraySchema = t.Array(ProjectSchema);