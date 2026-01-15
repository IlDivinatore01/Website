<template>
  <section id="connect" class="section">
    <h2 class="section-title">Connect With Me</h2>

    <div v-if="loading" class="loading-state">
      <p>Loading connection links...</p>
    </div>

    <div v-else-if="error" class="error-state">
      <p>Failed to load connection links: {{ error.message }}</p>
    </div>

    <div v-else-if="connectData && (connectData.socialMedia.length > 0 || connectData.messagingApps.length > 0)" class="connect-container">
      <div v-if="connectData.socialMedia && connectData.socialMedia.length > 0" class="connect-subsection">
        <h3 class="subsection-title">Social & Professional</h3>
        <div class="links-grid">
          <a v-for="item in connectData.socialMedia" :key="item.id" :href="item.url" target="_blank" rel="noopener noreferrer" class="connect-link-card">
            <img v-if="item.icon" :src="getIconPath(item.icon)" :alt="`${item.name} logo`" class="connect-icon" />
            <div v-else class="icon-placeholder">
              {{ item.name.substring(0, 1).toUpperCase() }}
            </div>
            <span class="link-name">{{ item.name }}</span>
            <p v-if="item.description" class="link-description">{{ item.description }}</p>
          </a>
        </div>
      </div>

      <div v-if="connectData.messagingApps && connectData.messagingApps.length > 0" class="connect-subsection">
        <h3 class="subsection-title">Messaging &amp; Secure Contact</h3>
        <div class="links-grid">
          <a v-for="item in connectData.messagingApps" 
             :key="item.id" 
             :href="item.name === 'Session' || item.name === 'PGP Key' ? '#' : item.url" 
             :target="item.name === 'Session' || item.name === 'PGP Key' || item.url.startsWith('mailto:') ? '_self' : '_blank'" 
             rel="noopener noreferrer" 
             class="connect-link-card"
             @click="(item.name === 'Session' || item.name === 'PGP Key') ? copyToClipboard(item.url, $event, item.name) : null">
            <img v-if="item.icon" :src="getIconPath(item.icon)" :alt="`${item.name} logo`" class="connect-icon" />
            <div v-else class="icon-placeholder">
              {{ item.name.substring(0, 1).toUpperCase() }}
            </div>
            <span class="link-name">{{ item.name }}</span>
            <p v-if="item.description" class="link-description">{{ item.description }}</p>
          </a>
        </div>
      </div>
    </div>

    <div v-else class="empty-state">
      <p>No connection links to display at the moment.</p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';

interface ConnectItem {
  id: string;
  name: string;
  url: string;
  type: 'social' | 'messaging';
  icon?: string;
  description?: string;
}

interface ConnectSectionData {
  socialMedia: ConnectItem[];
  messagingApps: ConnectItem[];
}

const connectData = ref<ConnectSectionData | null>(null);
const loading = ref(true);
const error = ref<Error | null>(null);

const getIconPath = (iconFilename: string) => {
  return `/assets/images/connect/${iconFilename}`;
};

const copyToClipboard = (text: string, event: MouseEvent, itemName: string) => {
  event.preventDefault(); // Prevent default anchor tag behavior
  navigator.clipboard.writeText(text)
    .then(() => {
      if (itemName === 'Session') {
        alert('Session ID copied to clipboard!');
      } else if (itemName === 'PGP Key') {
        alert('PGP command copied to clipboard!');
      } else {
        alert('Copied to clipboard!'); // Generic message
      }
    })
    .catch(err => {
      console.error(`Failed to copy ${itemName}:`, err);
      alert(`Failed to copy ${itemName}. Ensure you are on a secure connection (HTTPS or localhost).`);
    });
};

onMounted(() => {
  fetch('/api/connect')
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    })
    .then(data => {
      connectData.value = {
          socialMedia: data.socialMedia || [],
          messagingApps: data.messagingApps || []
      };
      loading.value = false;
    })
    .catch(e => {
      error.value = e instanceof Error ? e : new Error(String(e));
      console.error("Error fetching connect data:", e);
      loading.value = false;
    });
});
</script>

<style scoped>
.connect-container {
  max-width: 1000px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 3rem; /* Space between subsections */
}

.connect-subsection {
  background-color: #1e1e1e;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
}

.subsection-title {
  color: #64b5f6;
  font-size: 1.75rem;
  margin-bottom: 1.5rem;
  text-align: center;
  border-bottom: 2px solid #333333;
  padding-bottom: 0.75rem;
}

.links-grid {
  display: grid;
  /* Adjust minmax for desired card size and responsiveness */
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); /* Reduced min card width */
  gap: 1rem; /* Reduced gap */
}

.connect-link-card {
  background-color: #2a2a2a;
  border-radius: 8px;
  padding: 1rem; /* Reduced padding */
  text-decoration: none;
  color: #e0e0e0;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  transition: all 0.3s ease;
  min-height: 120px; /* Reduced min-height */
  justify-content: center; /* Center content vertically */
}

.connect-link-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.4);
}

.connect-icon {
  width: 36px; /* Reduced icon size */
  height: 36px; /* Reduced icon size */
  margin-bottom: 0.5rem; /* Reduced margin */
  object-fit: contain; /* Ensures the icon aspect ratio is maintained */
}

.icon-placeholder {
  width: 36px;  /* Reduced placeholder size */
  height: 36px; /* Reduced placeholder size */
  border-radius: 50%;
  background-color: #64b5f6;
  color: #121212; 
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem; /* Reduced font size */
  font-weight: bold;
  margin-bottom: 0.5rem; /* Reduced margin */
  flex-shrink: 0; 
}

.link-name {
  font-size: 0.95rem; /* Reduced font size */
  font-weight: 600; 
  margin-bottom: 0.3rem; /* Adjusted margin */
  color: #ffffff;
}

.link-description {
  font-size: 0.75rem; /* Reduced font size */
  color: #b0b0b0;
  line-height: 1.3; /* Adjusted line height */
  flex-grow: 1; 
}

.loading-state,
.error-state,
.empty-state {
  text-align: center;
  padding: 3rem;
  color: #aaaaaa;
  font-size: 1.1rem;
}

.error-state {
  color: #ff7961;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .connect-subsection {
    padding: 1.25rem; /* Adjusted padding */
  }
  .subsection-title {
    font-size: 1.5rem; /* Adjusted font size */
  }
  .links-grid {
    grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); /* Further reduced min card width */
    gap: 0.8rem; /* Further reduced gap */
  }
  .connect-link-card {
    padding: 0.8rem; /* Further reduced padding */
    min-height: 110px; /* Further reduced min-height */
  }
  .connect-icon {
    width: 32px; /* Further reduced icon size */
    height: 32px; /* Further reduced icon size */
  }
  .icon-placeholder {
    width: 32px; /* Further reduced placeholder size */
    height: 32px; /* Further reduced placeholder size */
    font-size: 1rem; /* Further reduced font size */
  }
  .link-name {
    font-size: 0.9rem; /* Further reduced font size */
  }
  .link-description {
    font-size: 0.7rem; /* Further reduced font size */
  }
}

@media (max-width: 480px) {
    .links-grid {
        grid-template-columns: 1fr; /* Single column on very small screens */
    }
}
</style>