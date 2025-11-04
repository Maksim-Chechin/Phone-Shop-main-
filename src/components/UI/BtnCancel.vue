vb
<template>
  <div class="btnCanselBlock">
    <button class="btnCancel">
      <slot></slot>
    </button>
  </div>
</template>

<script setup></script>

<style lang="scss">
.btnCancelBlock {
  display: flex;
  justify-content: center;
}

.btnCancel {
  width: 70%;
  height: 44px;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  border-radius: 8px;
  background: white;
  border: 1.5px solid $colorBtnCansel;
  color: $colorBtnCansel;
  font-size: 18px;
  font-weight: 500;
  min-width: 100px;

  &:hover {
    opacity: 0.9;
  }
}
</style>
