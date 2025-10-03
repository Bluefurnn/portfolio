<template>
  <div>
    <img :src="project.image" :alt="project.title" />
    <div>
      <h3>{{ project.title }}</h3>
      <p>{{ project.description }}</p>
      <router-link :to="project.link">View →</router-link>
    </div>
  </div>
</template>

<script lang="ts" setup>
defineProps({
  project: {
    type: Object,
    required: true,
  },
})
</script>

<style lang="scss" scoped>
// .card {
//   @include card-hover; // globalni mixin
//   border-radius: $card-radius; // globalna varijabla
// }

// .text-primary {
//   color: $primary-color;
// }

// .fade-up {
//   @extend .fade-up;
// }
</style>
