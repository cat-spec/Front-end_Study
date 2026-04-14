<template>
  <div style="background-color: aquamarine;">
    <h1>我是Dog组件</h1>
    {{ id }}
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, toRefs, onMounted} from 'vue'
import { useRouter } from 'vue-router'
defineProps({
    id:String
})
// const {currentRoute}=useRouter();
// console.log(currentRoute)
// console.log(currentRoute.value.params.id)


</script>
<style scoped lang="less">
</style>