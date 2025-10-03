<template>
  <span>
    {{ skill }}
  </span>
</template>

<script lang="ts" setup>
defineProps({
  skill: {
    type: String,
    required: true,
  },
})
</script>

<style lang="scss" scoped>
// .skill-badge {
//   background-color: $secondary-color;
//   color: white;
//   transition: all 0.3s ease;

//   &:hover {
//     background-color: $primary-color;
//     transform: scale(1.05) !important;
//   }
// }
// .fade-up {
//   @extend .fade-up; // globalna animacija iz main.scss
// }
</style>
