<template>
  <article class="productCards" >
    <p class="discount" v-if="product.isPromo">Акция {{ discountPercent }}</p>
    <div class="image">
      <img :src="product.image" :alt="product.title" class="productImage" />
    </div>
    <header class="title">
      <h3>{{ product.title }}</h3>
    </header>
    <section class="price">
      <p class="discountedPrice" v-if="product.isPromo">{{ product.discountedPrice }} ₽</p>
      <strong v-if="product.price" :class="{ crossed: product.isPromo }">
        {{ product.price }} ₽
      </strong>
    </section>
    <section class="like">
      <span>В наличии</span>
      <button class="btnLike"></button>
    </section>
    <div class="btn">
      <button class="btnCart">В корзину</button>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  src: String,
  alt: String,
  title: String,
  isPromo: Boolean,
  discount: Number,
  discountedPrice: Number,
  price: Number,
  product: Object,
})

const discountPercent = computed(() => {
  const p = props.product
  if (p?.isPromo && p.price && p.discountedPrice) {
    const discount = 100 - Math.round((p.discountedPrice / p.price) * 100)
    return `-${discount} %`
  }
  return ''
})

</script>

<style lang="scss">
.productCards {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 230px;
  height: 100%;
  padding: 10px 20px 20px 20px;
  margin: 0 0 40px 0;
  box-shadow: 0 0 16px 0px rgb(179 179 179 / 45%);
  border-radius: 10px;

  .discount {
    background-color: rgb(235, 186, 26);
    position: absolute;
    top: 0;
    right: 0;
    padding: 5px 10px;
    margin: 0;
    border-radius: 10px;
  }

  .productImage {
    width: 100%;
    height: 200px;
    object-fit: contain;
    margin-bottom: 10px;
  }

  .title {
    flex-grow: 1;

    h3 {
      font-size: 20px;
      font-weight: 400;
      text-align: left;
      margin: 15px 0 15px 0;
    }
  }

  .price {
    display: flex;
    justify-content: space-around;
    align-items: end;
    margin: 0 0 16px 0;

    .crossed {
      position: relative;
      font-size: 19px;
      font-weight: 300;

      text-decoration-thickness: 2px;
      &::before{
        content: '';
        position: absolute;
        top: 45%;
        left: 50%;
        transform: translate(-50%);
        border-bottom: 2px solid $colorPrice;
        width: 130%;

      }
    }

    .discountedPrice {
      font-weight: 500;
      margin: 0;
      color: $colorPrice;
    }

    strong {
      font-weight: 500;
    }
  }

  .like {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 0 0 20px 0;

    span {
      color: rgb(22, 155, 0);
      font-size: 14px;
      font-weight: 300;
    }
  }

  .btn {
    display: flex;
    flex-direction: row;
    justify-content: center;
  }
}
</style>
