<template>
  <div>
    <h1>我是Cat组件</h1>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, toRefs, onMounted} from 'vue'
import { useRouter } from 'vue-router'
const {currentRoute}=useRouter();
console.log(currentRoute.value.query.name)

</script>
<style scoped lang="less">
</style>