<template>
  <section id="bio" class="section">
    <h2 class="section-title">About Me</h2>
    
    <div v-if="loading" class="loading-state">
      <p>Loading bio...</p>
    </div>
    
    <div v-else-if="error" class="error-state">
      <p>Failed to load bio: {{ error.message }}</p>
    </div>
    
    <div v-else-if="bio" class="bio-card">
      <div class="bio-header">
        <img 
          v-if="bio.profileImageUrl" 
          :src="bio.profileImageUrl" 
          :alt="bio.fullName"
          class="profile-image"
        />
        <div class="bio-info">
          <h3 class="full-name">{{ bio.fullName }}</h3>
          <p class="tagline">{{ bio.tagline }}</p>
        </div>
      </div>
      
      <div class="bio-content">
        <p class="summary">{{ bio.summary }}</p>
      </div>

      <!-- Add this section for the CV download button -->
      <div class="cv-download-container">
        <a href="/assets/files/Simone_Miglio_CV_2025.pdf" download="Simone_Miglio_CV_2025.pdf" class="cv-download-button">
          My Curriculum Vitae
        </a>
      </div>
      <!-- End of CV download button section -->
    </div>
    
    <div v-else class="empty-state">
      <p>No bio information available.</p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';

interface Bio {
  fullName: string;
  tagline: string;
  summary: string;
  profileImageUrl?: string;
}

const bio = ref<Bio | null>(null);
const loading = ref(true);
const error = ref<Error | null>(null);

onMounted(async () => {
  try {
    const response = await fetch('/api/bio');
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    bio.value = await response.json();
  } catch (e) {
    error.value = e instanceof Error ? e : new Error(String(e));
    console.error("Error fetching bio:", e);
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.bio-card {
  background-color: #1e1e1e;
  border-radius: 12px;
  padding: 2.5rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  max-width: 800px;
  margin: 0 auto;
}

.bio-header {
  display: flex;
  align-items: center;
  gap: 2rem;
  margin-bottom: 2rem;
}

.profile-image {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid #64b5f6;
  flex-shrink: 0;
}

.bio-info {
  flex: 1;
}

.full-name {
  font-size: 2rem;
  margin-bottom: 0.5rem;
  color: #ffffff;
}

.tagline {
  font-size: 1.1rem;
  color: #b0b0b0;
  font-style: italic;
  margin: 0;
}

.bio-content {
  text-align: left;
}

.summary {
  font-size: 1.1rem;
  line-height: 1.8;
  color: #d0d0d0;
  /* Adjust margin-bottom if needed to make space for the button */
  margin-bottom: 1.5rem; 
}

/* Styles for the CV download button */
.cv-download-container {
  text-align: center; /* Center the button */
  margin-top: 2rem; /* Add some space above the button */
}

.cv-download-button {
  display: inline-block;
  padding: 0.8em 1.5em;
  font-size: 1em;
  font-weight: 500;
  font-family: inherit;
  background-color: #64b5f6; /* Primary action color */
  color: #ffffff;
  border: 1px solid transparent;
  border-radius: 8px;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.25s;
}

.cv-download-button:hover {
  background-color: #90caf9; /* Lighter shade on hover */
  border-color: #90caf9;
  transform: translateY(-2px); /* Slight lift effect */
}

.cv-download-button:focus,
.cv-download-button:focus-visible {
  outline: 4px auto -webkit-focus-ring-color;
}
/* End of styles for CV download button */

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
@media (max-width: 768px) {
  .bio-card {
    padding: 1.5rem;
  }
  
  .bio-header {
    flex-direction: column;
    text-align: center;
    gap: 1.5rem;
  }
  
  .profile-image {
    width: 100px;
    height: 100px;
  }
  
  .full-name {
    font-size: 1.5rem;
  }
}
</style>
