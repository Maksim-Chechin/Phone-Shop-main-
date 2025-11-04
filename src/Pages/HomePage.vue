<template>
  <main>
    <div class="greetings">
      <h2 v-if="authStore.user">Добро пожаловать {{ authStore.user.name }}!</h2>
    </div>
    <carousel></carousel>
    <app-menu></app-menu>
    <discounts></discounts>
  </main>
</template>

<script setup>
import Discounts from '@/components/Discounts.vue'
import Carousel from '@/components/Carousel.vue'
import AppMenu from '@/components/AppMenu.vue'
import { useAuthStore } from '@/Stores/Auth.js'

const authStore = useAuthStore()

</script>

<style lang="scss">
.greetings{
  display: flex;
  justify-content: center;
  padding: 1em;
}
</style>
