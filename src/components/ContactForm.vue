<template>
  <form @submit.prevent="sendEmail">
    <h2>Contact Me</h2>

    <div>
      <label for="name">Name</label>
      <input v-model="form.name" type="text" id="name" required />
    </div>

    <div>
      <label for="email">Email</label>
      <input v-model="form.email" type="email" id="email" required />
    </div>

    <div>
      <label for="message">Message</label>
      <textarea v-model="form.message" id="message" required rows="5"></textarea>
    </div>

    <button type="submit">Send</button>

    <p v-if="status" :class="statusClass">{{ status }}</p>
  </form>
</template>

<script lang="ts" setup>
import { reactive, ref } from 'vue'
import emailjs from '@emailjs/browser'

const form = reactive({
  name: '',
  email: '',
  message: '',
})

const status = ref('')
const statusClass = ref('text-green-600')

const sendEmail = async () => {
  try {
    const serviceID = 'YOUR_SERVICE_ID'
    const templateID = 'YOUR_TEMPLATE_ID'
    const publicKey = 'YOUR_PUBLIC_KEY'

    await emailjs.send(serviceID, templateID, { ...form }, publicKey)
    status.value = 'Message sent successfully!'
    statusClass.value = 'text-green-600'
    form.name = ''
    form.email = ''
    form.message = ''
  } catch (err) {
    status.value = 'Failed to send message. Try again later.'
    statusClass.value = 'text-red-600'
    console.error(err)
  }
}
</script>

<style lang="scss" scoped>
// .fade-up {
//   @extend .fade-up; // globalna animacija iz main.scss
// }

// .text-primary {
//   color: $primary-color;
// }

// button {
//   @include card-hover; // opcionalno, dodaje hover efekte
// }
</style>
