<template>
  <main class="CategoryProductsPage">
    <app-menu></app-menu>
    <section class="category">
      <header class="categoryHeader">
        <h2>{{ category.title || 'Загрузка . . .' }}</h2>
      </header>
      <div class="productList" v-if="category.products">
        <product-list-card
          v-for="(product, index) in category.products"
          :key="index"
          :product="product"
          @click="handleProductClick(product)"
        >
        </product-list-card>
      </div>

      <product-modal
        v-if="openProduct"
        :product="selectedProduct"
        :category="category"
        @close="openProduct = false"
        >{{ category.title }}
      </product-modal>
    </section>
  </main>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { ref, watch } from 'vue'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '@/firebase.js'
import AppMenu from '@/components/AppMenu.vue'
import ProductListCard from '@/components/UI/ProductListCard.vue'
import ProductModal from '@/components/Modals/ProductModal.vue'

const route = useRoute()
const category = ref({})
const openProduct = ref(false)
const selectedProduct = ref(null)

const handleProductClick = (product) => {
  selectedProduct.value = product
  openProduct.value = true
}

const loadCategory = async (id) => {
  if (!id) return
  const docRef = doc(db, 'categories', id)
  const docSnap = await getDoc(docRef)

  if (docSnap.exists()) {
    category.value = docSnap.data()
  } else {
    category.value = null
  }
}
loadCategory(route.params.id)

watch(
  () => route.params.id,
  (newId) => {
    loadCategory(newId)
  },
)
</script>

<style lang="scss">
.CategoryProductsPage {
  position: relative;
}

.category {
  .categoryHeader {
    margin: 2em 0;
  }
}

.productList {
  display: grid;
  grid-template-columns: auto auto auto auto;
  justify-items: center;
  gap: 1em;
  margin: 3em 0 7em;
}
</style>
