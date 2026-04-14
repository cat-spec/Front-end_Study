<template>
  <div>
    <h1>情况一</h1>
    {{ name }}
    <button @click="changeName">修改姓名</button>
    <h1>情况二</h1>
    {{ person.name }}+{{ person.age }}
    <button @click="changePerson">修改人物</button>
  </div>
</template>

<script setup lang="ts">
import {watch, ref, reactive, toRefs, onMounted} from 'vue'
let name=ref("张三");
let stopname=watch(name,(newname,oldname)=>{
    console.log(newname,oldname)
})
function changeName(){
    name.value="李四"
} 

let person=ref({
    name:"张三",
    age:18,
})
let stopperson=watch(person,(newperson,oldperson)=>{
    console.log(newperson,oldperson)
},{deep:true})
function changePerson(){
    person.value.name="新名称"
    // person.value.age=20
}


</script>
<style scoped lang="less">
</style>