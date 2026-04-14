<template>
  <div></div>
</template>

<script setup lang="ts">
import { ref, reactive, toRefs, onMounted, onBeforeMount, onBeforeUnmount} from 'vue'
onMounted(()=>{
    console.log("组件挂载完成")
})
onBeforeMount(()=>{
    console.log("组件挂载前")
})
onBeforeUnmount(()=>{
    console.log("组件卸载前")
})

</script>
<style scoped lang="less">
</style>