<template>
  <div class="app-wrapper">
    <!-- Fixed Header -->
    <header class="header">
      <nav class="nav">
        <a href="#bio" class="nav-link">Bio</a>
        <a href="#projects" class="nav-link">Projects</a>
        <a href="#skills" class="nav-link">Skills</a>
        <a href="#connect" class="nav-link">Connect</a>
      </nav>
    </header>
    
    <!-- Main Content with proper spacing -->
    <main class="main-content">
      <div class="content-container">
        <slot></slot>
      </div>
    </main>
    
    <!-- Footer -->
    <footer class="footer">
      <div class="footer-content">
        <p>&copy; {{ new Date().getFullYear() }} by <a href="https://github.com/IlDivinatore01">Simone Miglio</a> is licensed under <a href="https://opensource.org/license/mit">MIT License</a></p>
        <p>Built with ElysiaJS, VueJS and Typescript.</p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
// Component logic
</script>

<style scoped>
.app-wrapper {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #121212;
}

.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background-color: #1f1f1f;
  border-bottom: 1px solid #333;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
  z-index: 1000;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.nav {
  display: flex;
  gap: 1.5rem;
}

.nav-link {
  color: #e0e0e0;
  text-decoration: none;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  transition: all 0.3s ease;
}

.nav-link:hover {
  color: #64b5f6;
  background-color: rgba(100, 181, 246, 0.1);
}

/* Main Content */
.main-content {
  flex: 1;
  margin-top: 60px; 
  background-color: #121212;
}

.content-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
}

/* Footer */
.footer {
  background-color: #1f1f1f;
  border-top: 1px solid #333;
  margin-top: auto;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
  text-align: center;
}

.footer p {
  color: #aaaaaa;
  margin: 0;
  font-size: 0.9em;
}

/* Responsive */
@media (max-width: 768px) {
  .nav {
    gap: 0.8rem;
  }
  
  .nav-link {
    font-size: 0.9em;
    padding: 0.4rem 0.8rem;
  }
  
  .content-container {
    padding: 1rem 0.5rem;
  }
}
</style>