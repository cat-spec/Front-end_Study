<template>
  <div>
    加数<input type="text" v-model="addNum">
    被加数<input type="text" v-model="addNum2">
    结果：{{sum}}
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, toRefs, onMounted, computed} from 'vue'

let addNum=ref(0)
let addNum2=ref(0)
let sum=computed(()=>{
    return addNum.value+addNum2.value
})

// let sum=computed({
//     get(){
//         return
//     },
//     set(){}
// })
</script>
<style scoped lang="less">
</style>