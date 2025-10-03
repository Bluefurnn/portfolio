<template>
  <button @click="toggleTheme" class="theme-toggle">
    <span v-if="theme === 'light'">🌞</span>
    <span v-else-if="theme === 'dark'">🌙</span>
    <span v-else>auto</span>
  </button>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'

type Theme = 'light' | 'dark' | 'auto'
const theme = ref<Theme>('auto')

const applyTheme = (mode: Theme) => {
  const root = document.documentElement
  if (mode === 'auto') {
    root.style.colorScheme = 'light dark' // system decides
  } else {
    root.style.colorScheme = mode
  }
}

const toggleTheme = () => {
  theme.value = theme.value === 'light' ? 'dark' : theme.value === 'dark' ? 'auto' : 'light'
}

watch(theme, (val) => {
  localStorage.setItem('theme', val)
  applyTheme(val)
})

onMounted(() => {
  const saved = localStorage.getItem('theme') as Theme | null
  if (saved) theme.value = saved
  applyTheme(theme.value)
})
</script>

<style scoped>
.theme-toggle {
  font-size: 0.7rem;
  background: none;
  border: none;
  cursor: pointer;
}
</style>
