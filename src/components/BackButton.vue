<template>
  <button @click="goBack" class="back-button"><i class="icon-back"></i>Back</button>
</template>

<script lang="ts" setup>
import { useRouter } from 'vue-router'

// router i trenutno aktivna ruta
const router = useRouter()

// helper: idi nazad ako ima istorije, inače fallback
const goBack = () => {
  if (window.history.state && window.history.state.back) {
    // postoji prethodna ruta u istoriji
    router.back()
  } else {
    // nema prethodne rute → fallback na /work
    router.push('/work')
  }
}
</script>

<style lang="scss" scoped>
.back-button {
  background: none;
  border: none;
  align-self: start;
  margin-top: 2.6rem;
  margin-bottom: 1.6rem;
  cursor: pointer;
  text-decoration: underline;
  color: light-dark(var(--gray), var(--gray));
  &:hover {
    color: light-dark(var(--black), var(--white));
    text-decoration: none;
  }
}

.icon-back {
  --icon-size: 1rem;
  --icon-thickness: 0.3rem;

  position: relative;
  padding-left: 1rem; /* prostor za ikonicu */
  // background: none;
  // border: none;
  font-size: 1rem;
  cursor: pointer;
  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 60%;
    width: var(--icon-size);
    height: var(--icon-size);
    border-left: var(--icon-thickness) solid currentColor;
    border-bottom: var(--icon-thickness) solid currentColor;
    transform: translateY(-50%) rotate(45deg); /* strelica ulevo */
  }
}
</style>
