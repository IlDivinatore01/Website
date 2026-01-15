import { Skill } from './skills.model';

const skillsDB: Skill[] = [
    {
        id: 'skill-001',
        name: 'HTML5, CSS3, SASS',
        proficiency: 4,
        category: 'Web Development'
    },
    {
        id: 'skill-002',
        name: 'Vue.JS',
        proficiency: 3,
        category: 'Web Development'
    },
    {
        id: 'skill-003',
        name: 'Node.js, Express',
        proficiency: 4,
        category: 'Web Development'
    },
    {
        id: 'skill-004',
        name: 'Bun, ElysiaJS',
        proficiency: 4,
        category: 'Web Development'
    },
    {
        id: 'skill-005',
        name: 'Docker, Podman',
        proficiency: 4,
        category: 'DevOps'
    },
    {
        id: 'skill-006',
        name: 'Linux',
        proficiency: 5,
        category: 'Operating Systems'
    },
    {
        id: 'skill-007',
        name: 'Windows',
        proficiency: 4,
        category: 'Operating Systems'
    },
    {
        id: 'skill-008',
        name: 'Wireshark',
        proficiency: 4,
        category: 'Security Tools'
    },
    {
        id: 'skill-009',
        name: 'Nmap',
        proficiency: 3,
        category: 'Security Tools'
    },
    {
        id: 'skill-010',
        name: 'Burp Suite',
        proficiency: 4,
        category: 'Security Tools'
    },
    {
        id: 'skill-011',
        name: 'Python',
        proficiency: 2,
        category: 'Programming Languages'
    },
    {
        id: 'skill-012',
        name: 'C',
        proficiency: 3,
        category: 'Programming Languages'
    },
    {
        id: 'skill-013',
        name: 'TypeScript',
        proficiency: 4,
        category: 'Programming Languages'
    },
    {
        id: 'skill-014',
        name: 'PostgreSQL',
        proficiency: 3,
        category: 'Databases'
    },
    {
        id: 'skill-015',
        name: 'MySQL',
        proficiency: 3,
        category: 'Databases'
    },
    {
        id: 'skill-016',
        name: 'MongoDB',
        proficiency: 3,
        category: 'Databases'
    },
    {
        id: 'skill-017',
        name: 'TCP/IP',
        proficiency: 3,
        category: 'Networking'
    },
    {
        id: 'skill-018',
        name: 'DNS',
        proficiency: 4,
        category: 'Networking'
    },
    {
        id: 'skill-019',
        name: 'Firewalls',
        proficiency: 4,
        category: 'Networking'
    },
    {
        id: 'skill-020',
        name: 'Routing and Switching',
        proficiency: 4,
        category: 'Networking'
    },
    {
        id: 'skill-021',
        name: 'Git',
        proficiency: 3,
        category: 'Misc'
    },
    {
        id: 'skill-024',
        name: 'Open-Source Intelligence (OSINT)',
        proficiency: 4,
        category: 'Misc'
    }
];


export const getAllSkillsHandler = async () => {
    return skillsDB;
}