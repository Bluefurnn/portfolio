<template>
  <div class="container container--vertical">
    <!-- Hero / About sekcija -->
    <section class="fade-up">
      <h1 class="display-header">About Me</h1>
      <p>
        I'm Nikola, a frontend developer and UI/UX designer passionate about building interactive
        web experiences using Vue 3, Tailwind, and GSAP.
      </p>
      <!-- /images/profile.jpg -->
      <img
        src="/images/nikola-jovanovic-web-designer-developer.png"
        alt="Nikola Jovanovic Web Designer & Developer"
      />
    </section>

    <!-- Skills / Technologies -->
    <section>
      <h2>My Skills</h2>
      <div>
        <SkillBadge v-for="skill in skills" :key="skill" :skill="skill" />
      </div>
    </section>

    <!-- Contact Form -->
    <section>
      <ContactForm />
    </section>
  </div>
</template>

<script lang="ts" setup>
import SkillBadge from '@/components/SkillBadge.vue'
import ContactForm from '@/components/ContactForm.vue'

const skills = [
  'Vue 3',
  'Tailwind CSS',
  'SCSS',
  'GSAP',
  'UI/UX Design',
  'Figma',
  'Adobe Illustrator',
  'Photoshop',
  'Premiere',
  'Brand Identity',
]
</script>

<style lang="scss" scoped>
// .fade-up {
//   @extend .fade-up; // globalna animacija iz main.scss
// }

// .text-primary {
//   color: $primary-color;
// }

// img {
//   transition: transform 0.3s ease, box-shadow 0.3s ease;
//   &:hover {
//     transform: scale(1.05);
//     box-shadow: 0 10px 20px rgba(0,0,0,0.15);
//   }
// }
</style>
