<template>
  <div class="backgroundModal" @click.self="closeModal">
    <div class="layoutModal">
      <div>
        <button class="btnBack" @click.self="closeModal">
          <slot></slot>
        </button>
      </div>

      <div class="contentModal">
        <figure class="block-b">
          <img class="imageModal" :src="product.image" :alt="product.title" />
        </figure>
        <section class="priseBlockModal block-a">
          <p><strong> Модель: </strong> {{ product.title }}</p>
          <p>
            <span class="isPromo" v-if="product.isPromo">
              <strong> Акция: </strong> <b>{{ product.discountedPrice }} ₽</b>
            </span>
          </p>
          <p>
            <span :class="{ anotherPrice: product.isPromo }">
              <strong> Цена: </strong> {{ product.price }} ₽</span
            >
          </p>
          <div>
            <strong>Описание:</strong>
            <!--======= ВРЕМЕННЫЙ БДОК С ОПИСАНИЕМ ========-->

            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquam aperiam architecto aut
            beatae consectetur cum debitis dolorem ea eaque et eum facilis harum illo illum in,
            incidunt, inventore minus nam nemo neque nihil, non obcaecati porro quae quasi quidem
            quo quod unde velit vitae? Asperiores molestias nemo nobis repellendus? Error?

            <!--======= ВРЕМЕННЫЙ БДОК С ОПИСАНИЕМ ========-->
          </div>
        </section>
        <div class="btnBlockModal block-c">
          <button class="btnCart" aria-label="Добавить в корзину">В корзину</button>
          <button class="btnLike" aria-label="Добавить в избранное"></button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  product: Object,
  category: Object,
})
const emit = defineEmits(['close'])

const closeModal = () => {
  emit('close')
}
</script>

<style lang="scss">
.backgroundModal {
  padding: 30px;
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: rgba(0, 0, 0, 0.2);
  z-index: 1;

  .layoutModal {
    background: white;
    padding: 1em 1em 2em 1em;
    border-radius: 1em;
    width: 60%;
    height: auto;
  }
}

.btnBack {
  position: relative;
  font-size: 32px;
  font-weight: 400;
  padding: 0 0 0 35px;

  &::before {
    content: '';
    position: absolute;
    top: 10px;
    left: 0;
    width: 13px;
    height: 26px;
    background: url('@/assets/icons/Стрелка.svg') no-repeat;
  }
}

figure {
  display: flex;
  align-items: center;

  .imageModal {
    width: 80%;
  }
}

.contentModal {
  display: grid;
  grid-template-columns: 1fr 2fr 2fr;
  grid-template-rows: auto auto auto;
  grid-template-areas: 'b b a' 'b b c' 'b b c';
  gap: 10px;

  button {
    max-width: 80%;
  }
}

.block-a {
  grid-area: a;
}

.block-b {
  grid-area: b;
  justify-content: center;
}

.block-c {
  grid-area: c;
}

.btnBlockModal {
  display: flex;
  flex-direction: row;
  align-self: end;
  align-items: center;
  gap: 1em;
  margin: 2em 0;
}

.priseBlockModal {
  justify-self: center;
  display: flex;
  flex-direction: column;
  gap: 2%;

  p {
    font-size: 28px;
  }
}

.isPromo {
  color: $colorPrice;
}

.anotherPrice {
  position: relative;
  font-size: 24px;
  font-weight: 300;
  color: gray;

  &::before {
    content: '';
    position: absolute;
    top: 45%;
    left: 50%;
    transform: translate(-50%);
    border-bottom: 2px solid $colorPrice;
    width: 130%;
  }
}

figcaption {
  strong {
    font-size: 28px;
    display: block;
  }

  font-size: 18px;
  max-width: 80%;
}
</style>
