import { Bio } from './bio.model';
const bioDB: Bio = {
    fullName: "Simone Miglio",
    tagline: "Cybersecurity Student | IT Enthusiast",
    summary: "Driven by a fascination for securing the digital world, I'm a cybersecurity student and dedicated IT enthusiast. I'm a strong advocate for free software, believing in its power to foster innovation and accessibility. My intellectual curiosity extends to the complexities of European democracy, the ever-evolving landscape of geopolitics, and the broader field of intelligence, often explored through the practical application of OSINT. Beyond the screen, I unwind by diving into compelling movies and captivating TV shows, always appreciating a good story.",
    profileImageUrl: "/assets/images/profile.jpg",
};
export const getBioHandler = async () => bioDB;