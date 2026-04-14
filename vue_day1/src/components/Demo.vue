<template>
  <div>
    <h1>{{ personname }}</h1>
    <button @click="changeName">修改名称</button>
  </div>
</template>

<script setup lang="ts">
import {ref} from 'vue'
let personname=ref("xxxx1");
function changeName(){
        personname.value="新名称"
        console.log(personname.value)
    }

</script>