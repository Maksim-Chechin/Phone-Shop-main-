<template>
  <div>
    <input
      class="input"
      v-bind="$attrs"
      :value="props.modelValue"
      @input="emit('update:modelValue', $event.target.value)"
    />
  </div>
</template>

<script setup>
const props = defineProps({
  modelValue: [String, Number],
})
const emit = defineEmits(['update:modelValue'])
</script>

<style lang="scss">
.input {
  margin: 0;
  padding: 0.2em 0.7em;
  outline: none;
  background: none;
  color: #000000;
  font-size: 21px;
  box-shadow: none;
  display: inline-block;
  width: 100%;
  box-sizing: border-box;
  border: 0.7px solid rgb(12, 12, 12);
  border-radius: 8px;
}
</style>
