<template>
  <div class="container container--vertical">
    <BackButton />
    <!-- Hero sekcija za kategoriju -->
    <section>
      <h1 class="display-header display-header--small">{{ category?.name }}</h1>
      <p>{{ category?.description }}</p>
    </section>

    <!-- Grid projekata -->
    <section>
      <h2>Case Studies</h2>
      <div v-if="filteredProjects.length">
        <ProjectCard v-for="proj in filteredProjects" :key="proj.id" :project="proj" />
      </div>
      <p v-else>No projects added to this category yet.</p>
    </section>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import categories from '@/assets/data/categories.json'
import projects from '@/assets/data/projects.json'
import ProjectCard from '@/components/ProjectCard.vue'
import BackButton from '@/components/BackButton.vue'

const route = useRoute()
const categoryId = computed(() => route.params.id)

const category = computed(() => categories.find((cat) => cat.id === categoryId.value))

const filteredProjects = computed(() =>
  projects.filter((proj) => proj.category === categoryId.value),
)
</script>

<style lang="scss" scoped>
// .fade-up {
//   @extend .fade-up; // globalna animacija iz main.scss
// }

// .text-primary {
//   color: $primary-color;
// }
</style>
