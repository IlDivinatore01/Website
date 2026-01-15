<template>
  <MainLayout>
    <Bio />
    <Projects />
    <Skills />
    <Connect />
  </MainLayout>
</template>

<script setup lang="ts">
import MainLayout from './components/layout/MainLayout.vue';
import Bio from './components/sections/Bio.vue';
import Projects from './components/sections/Projects.vue';
import Skills from './components/sections/Skills.vue';
import Connect from './components/sections/Connect.vue';
</script>

<style>
/* Section spacing and anchor offset */
.section {
  margin-bottom: 4rem;
  scroll-margin-top: 80px; /* Offset for fixed header */
}

.section:last-child {
  margin-bottom: 2rem;
}

.section-title {
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 3rem;
  color: #ffffff;
}
</style>
