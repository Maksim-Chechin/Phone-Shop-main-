
<template>
  <figure class="productCategory">
    <div class="productCards">
      <img class="productImg" :src="src" :alt="alt" />
    </div>
    <figcaption>
      <h3>{{ title }}</h3>
    </figcaption>
  </figure>
</template>

<script setup>
defineProps({
  src: String,
  alt: String,
  title: String,
})
</script>

<style lang="scss">
.productCategory {
  display: flex;
  flex-direction: column;
  align-items: center;

  .productCards {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 200px;
    height: 211px;
    border-radius: 8px;
    background-color: $colorBrand;

    img {
      max-width: 100%;
      max-height: 100%;
      object-fit: contain;
    }
  }

  h3 {
    font-weight: 300;
    margin: 12px;
  }
}
</style>
