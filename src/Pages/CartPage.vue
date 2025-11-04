<template>
  <div>
    <h2>Корзина {{ count }}</h2>
  </div>
  <div class="btnBlock">
    <button class="like" @click="countLike"></button>
    <button class="dislike" @click="countDisLike"></button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import MainInput from '@/components/UI/MainInput.vue'

const count = ref(0)

const countLike = () => {
  count.value++
}
const countDisLike = () => {
  count.value--
}
</script>

<style lang="scss" scoped>
.btnBlock {
  display: flex;
  flex-direction: row;
  gap: 20px;
}

.like {
  width: 40px;
  height: 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: 8px;
  box-shadow: 1px 1px 20px 0 rgba(0, 0, 0, 0.1);
  background: rgb(246, 246, 246) url('@/assets/icons/Like.svg') no-repeat center / 60%;
}

.dislike {
  width: 40px;
  height: 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: 8px;
  box-shadow: 1px 1px 20px 0 rgba(0, 0, 0, 0.1);
  background: rgb(246, 246, 246) url('@/assets/icons/DisLike.svg') no-repeat center / 60%;
}
</style>
