<template>
  <footer class="main-footer">
    <div>
      <p>&copy; {{ new Date().getFullYear() }} Nikola Jovanovic. All rights reserved.</p>

      <div>
        <a href="https://github.com/yourusername" target="_blank" rel="noopener">GitHub</a>
        <a href="https://www.linkedin.com/in/yourusername" target="_blank" rel="noopener"
          >LinkedIn</a
        >
        <a href="mailto:your.email@example.com">Email</a>
      </div>
    </div>
  </footer>
</template>

<script lang="ts" setup>
// Nema posebne logike, samo prikaz footer-a
</script>

<style lang="scss" scoped>
// footer {
//   p {
//     font-size: 0.875rem;
//   }

//   a {
//     @include card-hover; // opcionalno, da linkovi imaju hover efekt
//   }
// }
</style>
