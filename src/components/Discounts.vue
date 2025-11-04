<template>
  <section class="discounts">
    <h2>Акции</h2>
    <ul class="discounts__cards">
      <li v-for="(product, index) in promoProducts" :key="index">
        <product-list-card
          :product="product"
          @click="handleProductClick(product)"
        ></product-list-card>
      </li>
    </ul>
  </section>
  <product-modal
    v-if="openProduct"
    :product="selectedProduct"
    :category="category"
    @close="openProduct = false"
  >Назад
  </product-modal>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '@/firebase.js'
import ProductListCard from '@/components/UI/ProductListCard.vue'
import ProductModal from '@/components/Modals/ProductModal.vue'

const promoProducts = ref([])
const category = ref({})
const openProduct = ref(false)
const selectedProduct = ref(null)

const handleProductClick = (product) => {
  selectedProduct.value = product
  category.value = {
    title: product.categoryTitle,
    id: product.categoryId
  }
  openProduct.value = true
}

const loadPromoProducts = async () => {
  const categoriesSnap = await getDocs(collection(db, 'categories'))
  const allPromo = []

  categoriesSnap.forEach((doc) => {
    const data = doc.data()
    if (Array.isArray(data.products)) {
      const promo = data.products
        .filter((p) => p.isPromo === true)
        .map((p) => ({
          ...p,
          categoryTitle: data.title,
          categoryId: doc.id,
        }))
      allPromo.push(...promo)
    }
  })

  promoProducts.value = allPromo
}
onMounted(() => {
  loadPromoProducts()
})
</script>

<style lang="scss">
.discounts {
  margin: 3em 0 7em;

  h2 {
    margin: 2em 0;
    font-size: 32px;
    font-weight: 400;
  }

  .discounts__cards {
    display: flex;
    gap: 2rem;
    justify-content: flex-start;
    overflow-x: auto;
  }
}
</style>
