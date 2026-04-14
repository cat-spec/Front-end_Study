<template>
  <div>
    <h1>我是父组件</h1>
    <Child message="我是父组件的消息">
      <template v-slot:rename>
        <h1>子组件插槽内容</h1>
      </template>
    </Child>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, toRefs, onMounted} from 'vue'
import Child from './Child.vue'

</script>
<style scoped lang="less">
</style>