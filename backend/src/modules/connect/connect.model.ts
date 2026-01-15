import { t } from 'elysia';

// Define the type for a single connect item
export const ConnectItemSchema = t.Object({
  id: t.String({ example: 'connect-001' }),
  name: t.String({ example: 'LinkedIn' }), // e.g., LinkedIn, GitHub, Signal, Email
  url: t.String({ example: 'https://linkedin.com/in/yourprofile' }),
  type: t.Union([t.Literal('social'), t.Literal('messaging')], { example: 'social', description: 'Type of the connect link: social or messaging' }),
  icon: t.Optional(t.String({ example: 'linkedin-icon.svg', description: 'Optional icon name or path' })),
  description: t.Optional(t.String({ example: 'My professional network profile.' }))
});

export type ConnectItem = typeof ConnectItemSchema.static;

// Define the schema for the connect section data, which will be an object with two arrays
export const ConnectSectionSchema = t.Object({
  socialMedia: t.Array(ConnectItemSchema, { default: [] }),
  messagingApps: t.Array(ConnectItemSchema, { default: [] })
});

export type ConnectSection = typeof ConnectSectionSchema.static;