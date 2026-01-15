import { Elysia } from 'elysia';
import { getAllSkillsHandler } from './skills.handler';
import { SkillsArraySchema } from './skills.model';

export const skillsRoutes = new Elysia({ prefix: '/api/skills', name: 'SkillsAPI' })
   .get('/', getAllSkillsHandler, {
        response: SkillsArraySchema,
        detail: {
            summary: 'Retrieve all skills',
            tags: ['Skills'] // Added example value
        }
    });