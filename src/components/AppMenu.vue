<template>
  <section class="catalog">
    <h2>Каталог</h2>
    <div
      class="scrollCatalog"
      ref="scrollCatalog"
      @mouseenter="stopScroll"
      @mouseleave="startScroll"
    >
      <ul class="catalog__cards">
        <li v-for="(img, index) in products" :key="index">
          <router-link :to="`/category/${img.id}`">
            <product-menu-card
              class="productImg"
              :src="img.src"
              :alt="img.title"
              :title="img.title"
            ></product-menu-card>
          </router-link>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import ProductMenuCard from '@/components/UI/ProductMenuCard.vue'

import img1 from '@/assets/images/product-1.png'
import img2 from '@/assets/images/product-2.png'
import img3 from '@/assets/images/product-3.png'
import img4 from '@/assets/images/product-4.webp'
import img5 from '@/assets/images/product-5.png'
import img6 from '@/assets/images/product-6.png'
import img7 from '@/assets/images/product-7.png'
import { onMounted, onUnmounted, ref } from 'vue'

const products = [
  { id: 'laptops', src: img1, title: 'Ноутбуки' },
  { id: 'monitors', src: img2, title: 'Мониторы' },
  { id: 'computers', src: img3, title: 'Компьютеры' },
  { id: 'smartphones', src: img4, title: 'Смартфоны' },
  { id: 'tablets', src: img5, title: 'Планшеты' },
  { id: 'chairs', src: img6, title: 'Кресла' },
  { id: 'accessories', src: img7, title: 'Аксессуары' },
]

const scrollCatalog = ref(null)
let intervalId = null
let scrollStep = 1
let direction = 1

const scroll = () => {
  if (!scrollCatalog.value) return
  const el = scrollCatalog.value
  el.scrollLeft += scrollStep * direction
  if (el.scrollLeft + el.clientWidth >= el.scrollWidth) {
    direction = -1
  } else if (el.scrollLeft <= 0) {
    direction = 1
  }
}
const startScroll = () => {
  if (!intervalId) {
    intervalId = setInterval(scroll, 30)
  }
}
const stopScroll = () => {
  clearInterval(intervalId)
  intervalId = null
}
onMounted(() => {
  startScroll()
})
onUnmounted(() => {
  stopScroll()
})
</script>

<style lang="scss">
.catalog {
  margin: 2em 0 1em 0;

  h2 {
    margin: 2em 0 1em 0;
  }

  .scrollCatalog {
    overflow-x: scroll;
    padding: 10px 0;

    scrollbar-width: none;
    -ms-overflow-style: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }

  .catalog__cards {
    display: flex;
    gap: 50px;
    flex-wrap: nowrap;
  }

  li {
    flex: 0 0 auto;
  }
}
</style>
