<template>
  <section class="container container--vertical">
    <h1 class="display-header display-header--small">Work Categories</h1>
    <div class="work-grid">
      <router-link
        v-for="category in categories"
        :key="category.id"
        :to="`/category/${category.id}`"
        class="category"
      >
        <p class="daterange">{{ category.daterange }}</p>
        <h3 class="cat-name">{{ category.name }}</h3>
        <!-- <p>{{ category.description }}</p> -->
      </router-link>
    </div>
  </section>
</template>

<script lang="ts" setup>
import categories from '@/assets/data/categories.json'
</script>

<style lang="scss" scoped>
.work-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0 5vw;
}
.category {
  display: block;
  margin-bottom: 3rem;
  .daterange {
    margin-bottom: 0;
    font-weight: 900;
    color: light-dark(var(--black), var(--white));
  }
  .cat-name {
    transition-duration: 0.3s;
    margin-top: 0.3rem;
  }
}
</style>
