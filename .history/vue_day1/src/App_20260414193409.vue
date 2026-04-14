<template>
    <!-- <h1 class="text-4xl font-bold text-center text-gray-800 mb-8">Vue 3 + Tailwind CSS 测试</h1> -->
   <el-tabs tab-position="left" style="height: 200px" class="demo-tabs">
    <el-tab-pane label="Tailwind学习">
        <TailwindTest></TailwindTest>
    </el-tab-pane>
    <el-tab-pane label="node学习">
        <NodeStudy></NodeStudy>
    </el-tab-pane>
    <el-tab-pane label="Role">Role</el-tab-pane>
    <el-tab-pane label="Task">Task</el-tab-pane>
  </el-tabs>
  

</template>


<script lang="ts" setup>
import NodeStudy from './components/NodeStudy.vue';
import TailwindTest from './components/TailwindTest.vue';
import type { TabsInstance } from 'element-plus'
</script>

<style scoped>

</style>
