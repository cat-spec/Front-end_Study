<template>
  <div>
    <h1 class="text-4xl">node增删改查 训练</h1>
    <div>
<el-table :data="tableData"  border style="height: 100px; width: 100%">
    <el-table-column prop="category" label="分类" width="180" />
    <el-table-column prop="description" label="描述" width="180" />
    <el-table-column prop="name" label="标题" />
</el-table>
    </div>
 <el-button type="primary">Primary</el-button>
<el-button type="danger">Danger</el-button>

<div class="text-4xl">图片增加删除</div>
<div>
    <input type="file" @change="handleFileChange" />
    <button class="btn" @click="uploadFile">上传</button>
    <!-- 上传成功后显示图片 -->
    <img v-if="imageUrl" :src="imageUrl" alt="Uploaded Image" />
</div>


  </div>
</template>

<script setup lang="ts">
import { ref, reactive, toRefs, onMounted} from 'vue'
import axios from 'axios';
let imageUrl=ref("");
let file=ref()

function handleFileChange(event:any) {
    console.log(event.target.files[0])
    file.value = event.target.files[0];
}

async function uploadFile(){
    const formData=new FormData()
    console.log(file.value)
    formData.append("file",file.value)
     let res=await axios.post("http://localhost:3000/artical/upload",formData,{
        headers:{
            "Content-Type":"multipart/form-data"
        }
     })
     console.log(res.data)
}




let tableData=ref([]);
async function getTableData(){
    let {data}=await axios.get("http://localhost:3000/artical/artinfo")
    tableData.value=data.data
    console.log(tableData.value)
}
onMounted(()=>{
    getTableData()
   
})


</script>
<style scoped lang="less">
</style>