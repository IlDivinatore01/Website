import { Elysia } from 'elysia';
import { swagger } from '@elysiajs/swagger';
import { cors } from '@elysiajs/cors';
import { bioRoutes } from './modules/bio/bio.routes';
import { projectsRoutes } from './modules/projects/projects.routes';
import { skillsRoutes } from './modules/skills/skills.routes';
import { connectRoutes } from './modules/connect/connect.routes'; // Add this import


// Determine the allowed origin based on an environment variable
const allowedOrigin = process.env.CORS_ORIGIN ?? 'http://localhost:5173';

const app = new Elysia()
   .use(cors({
       origin: allowedOrigin,
       methods: ['GET', 'POST'], // Specify allowed methods
       allowedHeaders: ['Content-Type', 'Authorization'], // Specify allowed headers
       // credentials: true, // Uncomment if you need to send cookies or authorization headers with credentials
   }))

   // The onAfterHandle for OPTIONS requests is likely not needed if @elysiajs/cors is configured correctly.
   // You can test removing it. If you encounter issues with specific preflight requests,
   // you might need to re-evaluate, but typically the cors middleware handles this.
   // .onAfterHandle(({ request, set }) => {
   //     if (request.method === "OPTIONS") {
   //         const allowHeader = set.headers["Access-Control-Allow-Headers"];
   //         if (allowHeader === "*") { // This condition might not be met if allowedHeaders is specific
   //             const requestHeaders = request.headers.get("Access-Control-Request-Headers");
   //             if (requestHeaders) {
   //                 set.headers["Access-Control-Allow-Headers"] = requestHeaders;
   //             }
   //         }
   //     }
   // })

   .use(swagger({
       path: '/api/docs',
       documentation: {
           info: {
               title: 'Portfolio API Documentation',
               version: '1.0.0',
               description: 'API endpoints for the personal portfolio website.'
           },
       }
   }))
   .use(bioRoutes)
   .use(projectsRoutes)
   .use(skillsRoutes)
   .use(connectRoutes)
   .get('/', () => ({ message: 'Welcome to the Portfolio API. Visit /api/docs for documentation.' }), {
       detail: { summary: 'API Root', tags: ['General'] }
   })
   .onError(({ code, error, set }) => {
       const errorMessage = error instanceof Error ? error.message : (typeof error === 'object' && error !== null ? JSON.stringify(error) : String(error));
       console.error(`Error [${code}]: ${errorMessage}`);

       if (code === 'NOT_FOUND') {
           set.status = 404;
           return { error: 'Route not found' };
       }

       if (code === 'VALIDATION') {
           set.status = 400;
           // Assuming 'error' for VALIDATION code has an 'all' property
           // which is typical for Elysia's schema validation errors.
           // You might need to import a specific error type from Elysia if available
           // or define an interface for it.
           let details: any = errorMessage; // Default to the general error message
           if (error && typeof error === 'object' && 'all' in error && Array.isArray((error as any).all)) {
               details = (error as any).all.map((e: any) => ({
                   field: e.path ?? 'unknown', // Handle cases where path might be undefined
                   message: e.message ?? 'Invalid value'
               }));
           }
           return { error: 'Validation failed', details };
       }

       set.status = 500;
       return { error: 'Internal Server Error' };
   })
   .listen(process.env.PORT ?? 3000);

const port = app.server?.port ?? (process.env.PORT ?? 3000);
const hostname = app.server?.hostname ?? 'localhost';

console.log(`🦊 ElysiaJS API is running at http://${hostname}:${port}`);
console.log(`📄 API Documentation available at http://${hostname}:${port}/api/docs`);