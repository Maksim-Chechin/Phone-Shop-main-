<template>
  <div class="flex-container">
    <div class="container mainPage">
      <header>
        <app-navbar></app-navbar>
      </header>
      <main>
        <router-view></router-view>
      </main>
    </div>
    <footer>
      <app-footer></app-footer>
    </footer>
  </div>
</template>

<script setup>
import AppNavbar from '@/components/AppNavbar.vue'
import AppFooter from '@/components/AppFooter.vue'
import { useAuthStore } from '@/Stores/Auth.js'
import { onMounted } from 'vue'

const authStore = useAuthStore()
onMounted(() =>{
  authStore.init()
})
</script>

<style lang="scss">
@use '@/assets/styles/reset' as *;
@use '@/assets/styles/base' as *;
@use '@/assets/styles/layout' as *;
@use '@/assets/styles/componentc' as *;
@use '@/assets/styles/media' as *;

.flex-container {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.mainPage {
  flex-grow: 1;
}
</style>
