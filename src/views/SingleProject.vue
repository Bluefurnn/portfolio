<template>
  <div class="container container--vertical">
    <BackButton />

    <!-- Hero -->
    <section>
      <img :src="project.hero" :alt="project.title" />
      <h1 class="display-header display-header--small">{{ project.title }}</h1>
      <p>{{ project.description }}</p>
    </section>

    <div class="article-grid">
      <!-- Case study -->
      <div>
        <div v-for="(block, index) in project.content" :key="index">
          <h2 v-if="block.type === 'subtitle'">{{ block.value }}</h2>
          <p v-else-if="block.type === 'text'">{{ block.value }}</p>
          <img v-else-if="block.type === 'image'" :src="block.value" />
          <video v-else-if="block.type === 'video'" loop muted playsinline>
            <source :src="block.value" type="video/mp4" />
          </video>
          <iframe
            v-else-if="block.type === 'embed'"
            width="560"
            height="315"
            :src="block.value"
            title="YouTube video player"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
          >
          </iframe>
        </div>
      </div>

      <!-- Sidebar -->
      <aside>
        <div>
          <h3>Technologies</h3>
          <ul>
            <li v-for="t in project.technologies" :key="t">{{ t }}</li>
          </ul>
        </div>
        <div>
          <h3>Software</h3>
          <ul>
            <li v-for="s in project.software" :key="s">{{ s }}</li>
          </ul>
        </div>
        <div>
          <h3>Role</h3>
          <p>{{ project.role }}</p>
        </div>
        <div>
          <h3>Primary Tasks</h3>
          <ul>
            <li v-for="task in project.tasks" :key="task">{{ task }}</li>
          </ul>
        </div>
      </aside>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import BackButton from '@/components/BackButton.vue'
import projects from '@/assets/data/projects.json'

// napravi tip iz JSON-a (ili iz posebnog Project.ts fajla ako imaš)
interface Project {
  id: string
  title: string
  description: string
  hero: string
  content: { type: string; value: string }[]
  technologies: string[]
  software: string[]
  role: string
  tasks: string[]
}

// fallback project (ako neko pogodi pogrešan id)
const defaultProject: Project = {
  id: '',
  title: '',
  description: '',
  hero: '',
  content: [],
  technologies: [],
  software: [],
  role: '',
  tasks: [],
}

const route = useRoute()

// uvek garantujemo da postoji objekat Project
const project = ref<Project>(projects.find((p) => p.id === route.params.id) || defaultProject)

// reaguje na promenu rute
watch(
  () => route.params.id,
  (newId) => {
    project.value = projects.find((p) => p.id === newId) || defaultProject
  },
)
</script>

<style lang="scss" scoped></style>
