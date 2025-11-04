<template>
  <main class="confirmBg">
    <div class="confirmModal">
      <h3>Хотите покинуть личный кабинет?</h3>
      <div class="confirmBtn">
        <btn-cancel @click="confirmLogout">Выйти</btn-cancel>
        <btn-login @click="$emit('update:show', false)">Отмена</btn-login>
      </div>
    </div>
  </main>
</template>

<script setup>
import BtnLogin from '@/components/UI/BtnLogin.vue'
import BtnCancel from '@/components/UI/BtnCancel.vue'

const emit = defineEmits(['update:show', 'confirm'])
const confirmLogout = () => {
  emit('confirm')
  emit('update:show', false)
}
</script>

<style lang="scss">
.confirmBg {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.4);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}

.confirmModal {
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  background: white;
  border-radius: 8px;
  width: 30vw;
  height: 25vh;
  text-align: center;
  padding: 1.5em;

  h3 {
    font-size: 30px;
  }

  .confirmBtn {
    display: flex;
    justify-content: space-evenly;
    padding: 1.5em;
  }
}
</style>
