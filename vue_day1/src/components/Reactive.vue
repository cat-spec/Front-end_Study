<template>
  <div>
    <h1>{{ person.name }}</h1>
    <button @click="changeName">修改姓名</button>
    <ol>
        <li v-for="item in items">{{item.name}}</li>
    </ol>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, toRefs, onMounted} from 'vue'
    let person=ref({
        name:"张三",
        age:18,
    })
    let items=[
        {
            name:"张三",
            age:18,
        },{
            name:"李四",
            age:19,
        },{
            name:"王五",
            age:20,
        }
    ]
function changeName(){
    console.log(person)
    person.value.name="新名称"
}
</script>
<style scoped lang="less">
</style>