<template>
  <div>
    <ProjectCard v-for="p in projects" :key="p.id" :project="p" />
  </div>
</template>

<script lang="ts" setup>
import ProjectCard from './ProjectCard.vue'
import projects from '@/assets/data/projects.json'
</script>

<style lang="scss" scoped>
/* Grid spacing je već Tailwind, ali možeš dodati fade-up globalno */
</style>
