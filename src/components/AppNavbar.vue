<template>
  <nav class="navbar">
    <div class="logo">
      <img src="@/assets/icons/glance.svg" />
    </div>
    <search class="search">
      <input type="text" name="search" placeholder="Введите для поиска" />
    </search>
    <ul class="nav-menu">
      <li>
        <router-link to="/" class="nav-icon home">Главная</router-link>
      </li>
      <li>
        <router-link v-if="authStore.user" to="/cart" class="nav-icon basket">Корзина</router-link>
      </li>
      <li>
        <router-link v-if="!authStore.user" to="/user" class="nav-icon login">Войти</router-link>
        <button v-else class="nav-icon getOut" @click="showConfirm = true">Выйти</button>
      </li>
    </ul>
  </nav>
  <confirm-modal
    v-if="showConfirm"
    :show="showConfirm"
    @update:show="showConfirm = $event"
    @confirm="logout"
  />
</template>

<script setup>
import { useAuthStore } from '@/Stores/Auth.js'
import ConfirmModal from '@/components/Modals/ConfirmModal.vue'
import { ref } from 'vue'

const authStore = useAuthStore()
const showConfirm = ref(false)

const logout = async () => {
  await authStore.logout()
  showConfirm.value = false
}
</script>

<style lang="scss">
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 1em 0;
  z-index: 0;

  .navbar::before {
    content: '';
    position: absolute;
    top: 85px;
    left: 0;
    width: 100%;
    height: 2px;
    border-bottom: 1px solid rgb(182, 182, 182);
    z-index: 1;
  }
}

.logo {
  img {
    width: 95px;
    height: 35px;
  }
}

.search {
  input {
    border-radius: 8px;
    background: rgb(222, 222, 222);
    padding: 14px 16px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    width: 754px;
    border: none;
    color: rgb(69, 69, 69);
    font-size: 16px;
  }
}

.nav-menu {
  display: flex;
  align-items: end;
  gap: 1.5em;
  width: 230px;
  height: 46px;
  font-size: 14px;
  font-weight: 300;
  color: rgb(69, 69, 69);

  .nav-icon {
    position: relative;
    text-decoration: none;
    color: inherit;
    cursor: pointer;
    display: inline-block;

    &::before {
      content: '';
      position: absolute;
      top: -26px;
      left: 50%;
      transform: translate(-50%);
      width: 25px;
      height: 24px;
      background-repeat: no-repeat;
    }
  }

  .home::before {
    background-image: url('@/assets/icons/home.svg');
  }

  .basket::before {
    background-image: url('@/assets/icons/basket.svg');
  }

  .login::before {
    background-image: url('@/assets/icons/login.svg');
  }

  .getOut::before {
    background-image: url('@/assets/icons/getOut.svg');
  }
}
</style>
