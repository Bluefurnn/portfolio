<template>
  <div>
    <HeaderMain />
    <RouterView v-slot="{ Component, route }">
      <Transition name="fade" mode="out-in">
        <Component :is="Component" :key="route.fullPath" />
      </Transition>
    </RouterView>
    <FooterMain />
  </div>
</template>

<script setup lang="ts">
import HeaderMain from '@/components/HeaderMain.vue'
import FooterMain from '@/components/FooterMain.vue'
</script>

<style lang="scss" scoped>
.fade-enter-active,
.fade-leave-active {
  transition:
    opacity 0.3s ease,
    transform 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(60px);
}
</style>
