import { Elysia } from 'elysia';
import { getConnectDataHandler } from './connect.handlers';
import { ConnectSectionSchema } from './connect.model';

export const connectRoutes = new Elysia({ prefix: '/api/connect', name: 'ConnectAPI' })
  .get('/', getConnectDataHandler, {
    response: ConnectSectionSchema,
    detail: {
      summary: 'Retrieve connect links and information',
      description: 'Returns a list of social media and messaging app links, categorized.',
      tags: ['Connect']
    }
  });