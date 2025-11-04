<template>
  <div class="AddProductForm">
    <h2>Добавить товар</h2>
    <form @submit.prevent="addProduct">
      <input v-model="title" type="text" placeholder="Название" required />
      <input v-model.number="price" type="number" placeholder="Цена" required />
      <input v-model.number="discountedPrice" type="number" placeholder="Скидочная цена" />
      <input v-model="image" type="url" placeholder="Ссылка на изображение" />

      <select v-model="category" required>
        <option disabled value="">Выберите категорию</option>
        <option v-for="cat in categories" :key="cat.value" :value="cat.value">{{cat.label}}</option>
      </select>

      <label><input type="checkbox" v-model="isPromo" />Акция</label>
      <button type="submit">Добавить</button>
    </form>
    <p v-if="message">{{ message }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useProductStore } from '@/Stores/AddProductStore.js'
import { storeToRefs } from 'pinia'

const store = useProductStore()
const { message } = storeToRefs(store)

const categories = [
  {value: 'computers', label: 'Компьютеры'},
  {value: 'laptops', label: 'Ноутбуки'},
  {value: 'smartphones', label: 'Смартфоны'},
  {value: 'tablets', label: 'Планшеты'},
  {value: 'accessories', label: 'Аксессуары'},
]

const title = ref('')
const price = ref('')
const discountedPrice = ref('')
const image = ref('')
const isPromo = ref(false)
const category = ref('')

const resetForm = () => {
  title.value = ''
  price.value = ''
  discountedPrice.value = ''
  image.value = ''
  isPromo.value = false
  category.value = ''
}

const addProduct = async () => {
  const productData = {
    title: title.value,
    price: price.value,
    discountedPrice: discountedPrice.value,
    image: image.value,
    isPromo: isPromo.value,
    category: category.value,
  }

  await store.addProduct(productData)

  if (!message.value.startsWith('Ошибка')) {
    resetForm()
  }
}
</script>

<style scoped>
.AddProductForm {
  max-width: 400px;
  margin: 2em auto;
  display: flex;
  flex-direction: column;
  gap: 1em;
}

input,
select {
  padding: 0.5em;
  width: 100%;
}

button {
  padding: 0.5em;
  background-color: #42b983;
  color: white;
  border: none;
  cursor: pointer;
}
</style>
