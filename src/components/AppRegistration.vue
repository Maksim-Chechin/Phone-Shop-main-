<template>
  <div class="appRegistrationForm">
    <h2>Регистрация</h2>
    <form class="registrationForm" @submit.prevent="register">
      <main-input v-model="name" type="text" placeholder="Имя" required></main-input>
      <main-input v-model="email" type="text" placeholder="Email" required></main-input>
      <main-input v-model="password" type="text" placeholder="Пароль" required></main-input>
      <btn-login class="registrationBtn" type="submit">Зарегистрироваться</btn-login>
    </form>

    <p v-if="error">{{ error }}</p>
    <p v-if="success">Регистрация прошла успешно</p>
  </div>
</template>
<script setup>
import { ref } from 'vue'
import { auth, db } from '@/firebase.js'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { doc, setDoc } from 'firebase/firestore'
import { useAuthStore } from '@/Stores/Auth.js'
import MainInput from '@/components/UI/MainInput.vue'
import BtnLogin from '@/components/UI/BtnLogin.vue'

const name = ref('')
const email = ref('')
const password = ref('')
const error = ref('')
const success = ref(false)

const authStore = useAuthStore()

const register = async () => {
  error.value = ''
  success.value = false

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email.value, password.value)
    const user = userCredential.user

    await setDoc(doc(db, 'users', user.uid), {
      uid: user.uid,
      name: name.value,
      email: email.value,
      role: 'user',
      createdAt: new Date(),
    })

    // Обновляем состояние пользователя в store
    await authStore.init()  // или сделать отдельный action для установки user после регистрации

    success.value = true
    name.value = ''
    email.value = ''
    password.value = ''
  } catch (err) {
    error.value = err.message
  }
}
</script>
<style lang="scss">
.appRegistrationForm{
  display: block;
  text-align: center;
  margin: 5% 0 0 0;
  h2{
    margin: 0 0 2em 0;
  }
}
.registrationForm{
  display: flex;
  flex-direction: column;
  max-width: 500px;
  margin: 0 auto;
  text-align: center;
  input {
    margin: 0 0 1.5em 0;
  }
}

</style>
