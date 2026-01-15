import { Elysia } from 'elysia';
import { getAllProjectsHandler } from './projects.handler';
import { ProjectsArraySchema } from './projects.model'; // Response schema

export const projectsRoutes = new Elysia({ prefix: '/api/projects', name: 'ProjectsAPI' }) // Naming plugins
   .get('/', getAllProjectsHandler, {
        response: ProjectsArraySchema, // Validate and type the response
        detail: { // For OpenAPI/Swagger documentation
            summary: 'Retrieve all projects',
            description: 'Returns a list of all projects in the portfolio.',
            tags: ['Projects']
        }
    });