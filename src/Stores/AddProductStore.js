import { defineStore } from 'pinia'
import { ref } from 'vue'
import { db } from '@/firebase.js'
import { collection, addDoc, updateDoc, doc, getDoc } from 'firebase/firestore'

export const useProductStore = defineStore('product', () => {
  const message = ref('')

  const addProduct = async (productData) => {
    try {
      const docRef = await addDoc(collection(db, 'products'), productData)
      await updateDoc(docRef, { id: docRef.id })

      const categoryRef = doc(db, 'categories', productData.category)
      const categorySnap = await getDoc(categoryRef)

      if (!categorySnap.exists()) {
        throw new Error(`Категория "${productData.category}" не найдена`)
      }

      const currentData = categorySnap.data()
      const currentProducts = Array.isArray(currentData.products) ? currentData.products : []

      const newProduct = { ...productData, id: docRef.id }

      await updateDoc(categoryRef, {
        products: [...currentProducts, newProduct],
      })

      message.value = `Товар добавлен в категорию "${productData.category}" с ID: ${docRef.id}`
    } catch (e) {
      message.value = 'Ошибка при добавлении товара: ' + e.message
    }
  }

  return {
    message,
    addProduct,
  }
})
