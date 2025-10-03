<template>
  <header class="navbar">
    <div class="navbar-brand">
      <!-- Logo / Brand -->
      <router-link class="navbar-item" to="/"> Nikola Jovanovic </router-link>
    </div>

    <ThemeToggle />

    <!-- Navigation -->
    <div class="navbar-menu">
      <div class="navbar-start">
        <router-link class="navbar-item" to="/work">Work</router-link>
        <router-link class="navbar-item" to="/about">About</router-link>
      </div>
    </div>
  </header>
</template>

<script lang="ts" setup>
import ThemeToggle from './ThemeToggle.vue'
</script>

<style lang="scss" scoped>
.navbar {
  display: flex;
  padding: 1rem;
  justify-content: space-between;

  &-item {
    transition: color 0.2s ease;
    color: light-dark(var(--gray), var(--light));
    padding: 0.6rem;

    &:hover {
      color: light-dark(var(--black), var(--white));
    }
  }

  &:before {
    --dot-size: 119vmax;
    content: '';
    width: var(--dot-size);
    height: var(--dot-size);
    background-color: light-dark(var(--black), #f1ebe1);
    border-radius: 113%;
    display: block;
    position: absolute;
    left: -50%;
    top: -50%;
    z-index: -1;
    opacity: 0.12;
  }
}
</style>
