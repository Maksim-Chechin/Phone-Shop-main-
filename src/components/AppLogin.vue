<template>
  <div class="appLogin">
    <h2>Личный кабинет</h2>
    <form class="loginForm" @submit.prevent="login">
      <main-input v-model="email" type="email" placeholder="Email" required />
      <main-input v-model="password" type="password" placeholder="Пароль" required />
      <btn-login type="submit">Войти</btn-login>
    </form>
    <p v-if="error">{{ error }}</p>
    <div class="registrationBtn">
      <router-link to="/user/registration">Зарегистрироваться</router-link>
    </div>
  </div>
</template>
<script setup>
import { ref } from 'vue'
import { auth } from '@/firebase.js'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/Stores/Auth.js'
import MainInput from '@/components/UI/MainInput.vue'
import BtnLogin from '@/components/UI/BtnLogin.vue'

const email = ref('')
const password = ref('')
const error = ref('')
const router = useRouter()
const authStore = useAuthStore()

const login = async () => {
  error.value = ''
  try {
    await signInWithEmailAndPassword(auth, email.value, password.value)
    // состояние пользователя обновится автоматически через store
    router.push('/')
  } catch (err) {
    error.value = err.message
  }
}
</script>
<style lang="scss">
.appLogin {
  display: block;
  text-align: center;
  margin: 15% 0 0 0;

  h2 {
    margin: 0 0 2em 0;
  }
}

.loginForm {
  display: flex;
  flex-direction: column;
  max-width: 500px;
  margin: 0 auto;
  text-align: center;

  input {
    margin: 0 0 1.5em 0;
  }

  button {
    margin: 2em 0 0 0;
  }
}

.registrationBtn {
  margin: 4em 0 0 0;
  font-size: 17px;

  a {
    color: darkred;

    &:hover {
      color: $colorBtnLogin;
    }
  }
}
</style>
