<template>
  <div style="background-color: aqua;">
    <h2>我是子组件 </h2>
    <slot name="rename"></slot>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, toRefs, onMounted} from 'vue'
let mes=defineProps(["message"])
console.log(mes)

</script>
<style scoped lang="less">
</style>