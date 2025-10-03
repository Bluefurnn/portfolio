<template>
  <section class="container container--vertical">
    <h1 class="fade-up display-header display-header--triangle">
      Hello,<br />
      I’m Designer &<br />
      Developer
    </h1>
    <div class="portrait">
      <img
        src="/images/nikola-jovanovic-web-designer-developer.png"
        alt="Nikola Jovanovic Web Designer & Developer"
      />
    </div>

    <router-link to="/work" class="button button--work">View My Work</router-link>
  </section>
</template>

<script lang="ts" setup></script>

<style lang="scss" scoped>
// HOME
.button {
  position: relative;
  transition: all 0.2s linear;
  align-self: end;
  margin-right: 18vmax;

  // ARROW
  &:before {
    content: '';
    position: relative;
    border-bottom: var(--arrow-style);
    left: 130%;
    top: var(--arrow-top);
    height: 0;
    display: block;
    width: var(--arrow-width);
  }
  &:after {
    content: '';
    display: block;
    position: absolute;
    border-bottom: var(--arrow-style);
    border-right: var(--arrow-style);
    left: 130%;
    top: var(--arrow-top);
    height: var(--arrow-size);
    width: var(--arrow-size);
    transform: rotate(-45deg);
  }

  // WORK BUTON POSITION
  &--work {
    position: sticky;
    bottom: 6dvh;
  }
}
</style>
