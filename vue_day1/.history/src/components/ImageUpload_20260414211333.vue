<template>
  <!-- 容器 -->
  <div class="container mx-auto px-4 py-8">
    <!-- 标题 -->
    <h1 class="text-2xl font-bold mb-6">图片上传测试</h1>
    
    <!-- 图片上传区域 -->
    <div class="mb-8">
      <!-- Element Plus 上传组件 -->
      <el-upload
        class="upload-demo"
        action="http://localhost:3001/api/upload" <!-- 上传接口地址 -->
        :on-success="handleSuccess" <!-- 上传成功回调 -->
        :on-error="handleError" <!-- 上传失败回调 -->
        :limit="1" <!-- 限制上传数量为1 -->
        :auto-upload="false" <!-- 关闭自动上传，需要手动触发 -->
        ref="uploadRef" <!-- 引用，用于手动触发上传 -->
      >
        <!-- 上传触发按钮 -->
        <template #trigger>
          <el-button type="primary">选择图片</el-button>
        </template>
        <!-- 提示信息 -->
        <template #tip>
          <div class="el-upload__tip">
            请选择要上传的图片
          </div>
        </template>
      </el-upload>
      <!-- 手动上传按钮 -->
      <el-button type="success" @click="submitUpload" class="mt-4">
        上传图片
      </el-button>
    </div>

    <!-- 上传状态显示 -->
    <div v-if="uploading" class="mb-6">
      <el-progress :percentage="progress" status="success" />
    </div>

    <!-- 上传成功结果显示 -->
    <div v-if="uploadedImage" class="mb-8">
      <h2 class="text-xl font-semibold mb-4">上传成功的图片</h2>
      <div class="border rounded-lg p-4">
        <!-- 显示上传的图片 -->
        <img :src="`http://localhost:3001${uploadedImage.path}`" alt="Uploaded Image" class="max-w-md" />
        <!-- 显示图片信息 -->
        <div class="mt-4">
          <p><strong>文件名:</strong> {{ uploadedImage.originalname }}</p>
          <p><strong>大小:</strong> {{ formatSize(uploadedImage.size) }}</p>
          <p><strong>类型:</strong> {{ uploadedImage.mimetype }}</p>
          <p><strong>上传时间:</strong> {{ formatDate(uploadedImage.uploadedAt) }}</p>
        </div>
      </div>
    </div>

    <!-- 已上传的图片列表 -->
    <div v-if="images.length > 0">
      <h2 class="text-xl font-semibold mb-4">所有已上传的图片</h2>
      <!-- 网格布局显示图片 -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <!-- 遍历显示每个图片 -->
        <div v-for="image in images" :key="image.id" class="border rounded-lg p-4">
          <img :src="`http://localhost:3001${image.path}`" alt="Image" class="max-w-full h-48 object-cover" />
          <div class="mt-4">
            <p><strong>文件名:</strong> {{ image.originalname }}</p>
            <p><strong>大小:</strong> {{ formatSize(image.size) }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// 导入必要的模块和类型
import { ref, onMounted } from 'vue'; // Vue 3 组合式API
import axios from 'axios'; // 用于发送HTTP请求
import type { UploadInstance } from 'element-plus'; // Element Plus 上传组件类型

// 响应式数据
const uploadRef = ref<UploadInstance>(); // 上传组件引用
const uploading = ref(false); // 上传状态
const progress = ref(0); // 上传进度
const uploadedImage = ref<any>(null); // 最近上传的图片信息
const images = ref<any[]>([]); // 所有已上传的图片列表

// 提交上传
const submitUpload = () => {
  uploading.value = true; // 设置上传状态为true
  progress.value = 0; // 重置进度为0
  
  // 模拟上传进度
  const interval = setInterval(() => {
    progress.value += 10; // 每次增加10%
    if (progress.value >= 100) {
      clearInterval(interval); // 进度达到100%时清除定时器
    }
  }, 100); // 每100毫秒更新一次进度
  
  uploadRef.value?.submit(); // 手动触发上传
};

// 上传成功处理
const handleSuccess = (response: any) => {
  uploading.value = false; // 设置上传状态为false
  progress.value = 100; // 设置进度为100%
  uploadedImage.value = response; // 保存上传成功的图片信息
  fetchImages(); // 重新获取所有图片列表
  
  // 显示成功消息
  ElMessage.success('图片上传成功');
};

// 上传失败处理
const handleError = (error: any) => {
  uploading.value = false; // 设置上传状态为false
  ElMessage.error('图片上传失败'); // 显示错误消息
  console.error('Upload error:', error); // 打印错误信息
};

// 获取所有已上传的图片
const fetchImages = async () => {
  try {
    // 发送GET请求获取图片列表
    const response = await axios.get('http://localhost:3001/api/images');
    images.value = response.data; // 更新图片列表
  } catch (error) {
    console.error('Error fetching images:', error); // 打印错误信息
  }
};

// 格式化文件大小
const formatSize = (bytes: number): string => {
  if (bytes < 1024) return bytes + ' B'; // 小于1KB
  if (bytes < 1048576) return (bytes / 1024).toFixed(2) + ' KB'; // 小于1MB
  return (bytes / 1048576).toFixed(2) + ' MB'; // 大于等于1MB
};

// 格式化日期
const formatDate = (dateString: string): string => {
  const date = new Date(dateString); // 转换为Date对象
  return date.toLocaleString(); // 转换为本地日期格式
};

// 组件挂载时获取已上传的图片
onMounted(() => {
  fetchImages();
});
</script>

<style scoped>
/* 组件样式 */
</style>