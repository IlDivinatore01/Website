<template>
  <section id="projects" class="section">
    <h2 class="section-title">Projects</h2>
    
    <div v-if="loading" class="loading-state">
      <p>Loading projects...</p>
    </div>
    
    <div v-else-if="error" class="error-state">
      <p>Failed to load projects: {{ error.message }}</p>
    </div>
    
    <div v-else-if="projects.length" class="projects-grid">
      <div v-for="project in projects" :key="project.id" class="project-card">
        <img 
          v-if="project.imageUrl" 
          :src="project.imageUrl" 
          :alt="project.title"
          class="project-image"
        />
        <div class="project-content">
          <h3 class="project-title">{{ project.title }}</h3>
          <p class="project-description">{{ project.description }}</p>
          
          <div class="project-tags">
            <span v-for="tag in project.tags" :key="tag" class="tag">
              {{ tag }}
            </span>
          </div>
          
          <a 
            v-if="project.projectUrl" 
            :href="project.projectUrl" 
            target="_blank" 
            class="project-link"
          >
            View Project
          </a>
        </div>
      </div>
    </div>
    
    <div v-else class="empty-state">
      <p>No projects to display.</p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';

interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  projectUrl?: string;
  tags: string[];
}

const projects = ref<Project[]>([]);
const loading = ref(true);
const error = ref<Error | null>(null);

onMounted(async () => {
  try {
    const response = await fetch('/api/projects');
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    projects.value = await response.json();
  } catch (e) {
    error.value = e instanceof Error ? e : new Error(String(e));
    console.error("Error fetching projects:", e);
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.projects-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  max-width: 1000px;
  margin: 0 auto;
}

.project-card {
  background-color: #1e1e1e;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  transition: all 0.3s ease;
}

.project-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.4);
}

.project-image {
  width: 100%;
  height: 200px;
  object-fit: cover;
  display: block;
}

.project-content {
  padding: 1.5rem;
}

.project-title {
  font-size: 1.25rem;
  margin-bottom: 1rem;
  color: #ffffff;
}

.project-description {
  color: #c0c0c0;
  line-height: 1.6;
  margin-bottom: 1.5rem;
}

.project-tags {
  margin-bottom: 1.5rem;
}

.tag {
  display: inline-block;
  background-color: #333333;
  color: #64b5f6;
  padding: 0.3rem 0.8rem;
  margin: 0.2rem 0.5rem 0.2rem 0;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
}

.project-link {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  background-color: #64b5f6;
  color: #ffffff;
  text-decoration: none;
  border-radius: 8px;
  font-weight: 500;
  transition: all 0.3s ease;
}

.project-link:hover {
  background-color: #90caf9;
  transform: translateY(-2px);
}

.loading-state,
.error-state,
.empty-state {
  text-align: center;
  padding: 3rem;
  color: #aaaaaa;
}

.error-state {
  color: #ff7961;
}

/* Responsive */
@media (min-width: 768px) {
  .projects-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .projects-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 480px) {
  .project-content {
    padding: 1rem;
  }
}
</style>