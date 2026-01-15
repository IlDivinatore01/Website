import { Project } from './projects.model';

// In-memory store for demonstration.
const projectsDB: Project[] = [
    {
        id: 'ebook',
        title: 'LaTeX eBook ',
        description: 'Progettazione Web e Mobile - University Exam',
        tags: ['LaTeX', 'eBook', 'University Exam'],
        projectUrl: 'https://github.com/IlDivinatore01/Editoria_Digitale',
        imageUrl: '/assets/images/projects/ebook.png',
    },
    {
        id: 'webapp',
        title: 'Website',
        description: 'This website is a personal project that showcases my skills and projects.',
        tags: ['Web App', 'Vue.js', 'Bun', 'Vite', 'TypeScript', 'ElysiaJS', 'html', 'css'],
        projectUrl: 'https://github.com/IlDivinatore01/MyPortfolioWebsite',
        imageUrl: '/assets/images/projects/website.jpg',
    }
];

export const getAllProjectsHandler = async () => {
    // In a real application, this would involve fetching data from a database.
    // Example: await new Promise(resolve => setTimeout(resolve, 100)); // Simulate async
    return projectsDB;
};