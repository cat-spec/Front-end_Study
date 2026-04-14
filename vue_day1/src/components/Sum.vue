<template>
  <div>
    <h1>当前和：{{sumStore.sum}}</h1>
    <button @click="sumStore.add">加1</button>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, toRefs, onMounted} from 'vue'
import { useSumStore } from '@/store/useSum'
const sumStore=useSumStore()
console.log(sumStore)


</script>
<style scoped lang="less">
</style>