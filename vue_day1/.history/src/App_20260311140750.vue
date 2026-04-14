<template>
  <!-- <h1>ref
     <Demo></Demo>
    
  </h1> -->
<!-- <RouterLink active-class="active" to="/dog/123">狗</RouterLink>
<RouterLink exact-active-class="" active-class="active" :to="{path:'/cat',query:{name:'cat11'}}">猫</RouterLink>
<button @click="changeRoute">编程跳转路由</button>
<br> -->
<!-- <router-view></router-view> -->
  <!-- <h2>reactive <reactive></reactive></h2> -->
  <!-- <h3>computed <computed></computed></h3>
  <h3>watch <watch></watch></h3> -->
  <!-- <h3>Father <Father></Father></h3> -->
  <!-- <h3><Live></Live></h3> -->
  <!-- <Sum></Sum> -->
  <!-- <Axios></Axios> -->
</template>


<script lang="ts" setup>
import Axios from './components/Axios.vue';
import Demo from './components/Demo.vue';
import Reactive from './components/Reactive.vue';
import Computed from './components/Computed.vue';
import Watch from './components/Watch.vue';
import Father from './components/Father.vue';
import Live from './components/Live.vue';
import Sum from './components/Sum.vue';

import { useRouter } from 'vue-router'
const router=useRouter()
function changeRoute(){
    router.push("/cat")
}

</script>

<style scoped>

.active{
  color: red;
}
h1{
  background-color: aqua;
  padding: 10px;
}
</style>
