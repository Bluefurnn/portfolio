<template>
  <aside class="fade-up">
    <div v-if="technologies?.length">
      <h3>Technologies</h3>
      <ul>
        <li v-for="t in technologies" :key="t">{{ t }}</li>
      </ul>
    </div>

    <div v-if="software?.length">
      <h3>Software</h3>
      <ul>
        <li v-for="s in software" :key="s">{{ s }}</li>
      </ul>
    </div>

    <div v-if="role">
      <h3>Role</h3>
      <p>{{ role }}</p>
    </div>

    <div v-if="tasks?.length">
      <h3>Primary Tasks</h3>
      <ul>
        <li v-for="task in tasks" :key="task">{{ task }}</li>
      </ul>
    </div>
  </aside>
</template>

<script lang="ts" setup>
import type { PropType } from 'vue'

defineProps({
  technologies: {
    type: Array as PropType<string[]>,
    required: false,
  },
  software: {
    type: Array as PropType<string[]>,
    required: false,
  },
  role: {
    type: String,
    required: false,
  },
  tasks: {
    type: Array as PropType<string[]>,
    required: false,
  },
})
</script>

<style lang="scss" scoped>
// .fade-up {
//   @extend .fade-up;
// }
</style>
