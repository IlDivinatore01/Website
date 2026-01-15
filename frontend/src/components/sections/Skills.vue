<template>
  <section id="skills" class="section">
    <h2 class="section-title">Skills</h2>
    
    <div v-if="loading" class="loading-state">
      <p>Loading skills...</p>
    </div>
    
    <div v-else-if="error" class="error-state">
      <p>Failed to load skills: {{ error.message }}</p>
    </div>
    
    <div v-else-if="skills.length" class="skills-container">
      <div v-for="category in categorizedSkills" :key="category.name" class="skill-category">
        <h3 class="category-title">{{ category.name }}</h3>
        <div class="skills-list">
          <div v-for="skill in category.skills" :key="skill.id" class="skill-item">
            <span class="skill-name">{{ skill.name }}</span>
            <div v-if="skill.proficiency" class="proficiency-dots">
              <span 
                v-for="n in 5" 
                :key="n" 
                :class="{ filled: n <= skill.proficiency }"
                class="dot"
              ></span>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div v-else class="empty-state">
      <p>No skills to display.</p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';

interface Skill {
  id: string;
  name: string;
  proficiency?: number;
  category?: string;
}

const skills = ref<Skill[]>([]);
const loading = ref(true);
const error = ref<Error | null>(null);

const categorizedSkills = computed(() => {
  if (!skills.value || skills.value.length === 0) {
    return [];
  }
  
  const categories: { [key: string]: Skill[] } = {};
  const defaultCategory = 'General';

  skills.value.forEach(skill => {
    const categoryName = skill.category || defaultCategory;
    if (!categories[categoryName]) {
      categories[categoryName] = [];
    }
    categories[categoryName].push(skill);
  });

  return Object.entries(categories).map(([name, skillsList]) => ({
    name,
    skills: skillsList.sort((a, b) => (b.proficiency || 0) - (a.proficiency || 0) || a.name.localeCompare(b.name))
  })).sort((a, b) => a.name.localeCompare(b.name));
});

onMounted(async () => {
  try {
    const response = await fetch('/api/skills');
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    skills.value = await response.json();
  } catch (e) {
    error.value = e instanceof Error ? e : new Error(String(e));
    console.error("Error fetching skills:", e);
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.skills-container {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
  max-width: 1000px;
  margin: 0 auto;
}

.skill-category {
  background-color: #1e1e1e;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
}

.category-title {
  color: #64b5f6;
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
  text-align: center;
  border-bottom: 2px solid #333333;
  padding-bottom: 0.5rem;
}

.skills-list {
  display: grid;
  gap: 1rem;
}

.skill-item {
  background-color: #2a2a2a;
  padding: 1rem 1.5rem;
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: background-color 0.3s ease;
}

.skill-item:hover {
  background-color: #333333;
}

.skill-name {
  color: #e0e0e0;
  font-weight: 500;
}

.proficiency-dots {
  display: flex;
  gap: 0.3rem;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: #444444;
  transition: background-color 0.3s ease;
}

.dot.filled {
  background-color: #64b5f6;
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
  .skills-container {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .skills-container {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 480px) {
  .skill-category {
    padding: 1.5rem;
  }
  
  .skill-item {
    padding: 0.8rem 1rem;
  }
}
</style>