<template>
  <div class="btnLoginBlock">
    <button class="btnLogin">
      <slot></slot>
    </button>
  </div>
</template>

<script setup></script>

<style lang="scss">
.btnLoginBlock{
  display: flex;
  justify-content: center;

}
.btnLogin {
  width: 70%;
  height: 44px;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  border-radius: 8px;
  background: white;
  border: 1.5px solid $colorBtnLogin;
  color: $colorBtnLogin;
  font-size: 18px;
  font-weight: 500;
  min-width: 100px;

  &:hover {
    opacity: 0.9;
  }
}
</style>
