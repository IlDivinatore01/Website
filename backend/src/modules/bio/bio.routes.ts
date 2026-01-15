import { Elysia } from 'elysia';
import { getBioHandler } from './bio.handler';
import { BioSchema } from './bio.model';

export const bioRoutes = new Elysia({ prefix: '/api/bio', name: 'BioAPI' })
   .get('/', getBioHandler, {
        response: BioSchema,
        detail: {
            summary: 'Retrieve biographical information',
            tags: ['Bio'],
        }
    });