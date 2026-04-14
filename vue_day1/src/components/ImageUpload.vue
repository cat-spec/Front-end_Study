<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="text-2xl font-bold mb-6">图片上传测试</h1>
    
    <!-- 图片上传区域 -->
    <div class="mb-8">
      <el-upload
        class="upload-demo"
        action="http://localhost:3001/api/upload"
        :on-success="handleSuccess"
        :on-error="handleError"
        :limit="1"
        :auto-upload="false"
        ref="uploadRef"
      >
        <template #trigger>
          <el-button type="primary">选择图片</el-button>
        </template>
        <template #tip>
          <div class="el-upload__tip">
            请选择要上传的图片
          </div>
        </template>
      </el-upload>
      <el-button type="success" @click="submitUpload" class="mt-4">
        上传图片
      </el-button>
    </div>

    <!-- 上传状态 -->
    <div v-if="uploading" class="mb-6">
      <el-progress :percentage="progress" status="success" />
    </div>

    <!-- 上传结果 -->
    <div v-if="uploadedImage" class="mb-8">
      <h2 class="text-xl font-semibold mb-4">上传成功的图片</h2>
      <div class="border rounded-lg p-4">
        <img :src="`http://localhost:3001${uploadedImage.path}`" alt="Uploaded Image" class="max-w-md" />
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
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
import { ref, onMounted } from 'vue';
import axios from 'axios';
import type { UploadInstance } from 'element-plus';

const uploadRef = ref<UploadInstance>();
const uploading = ref(false);
const progress = ref(0);
const uploadedImage = ref<any>(null);
const images = ref<any[]>([]);

// 提交上传
const submitUpload = () => {
  uploading.value = true;
  progress.value = 0;
  
  // 模拟上传进度
  const interval = setInterval(() => {
    progress.value += 10;
    if (progress.value >= 100) {
      clearInterval(interval);
    }
  }, 100);
  
  uploadRef.value?.submit();
};

// 上传成功处理
const handleSuccess = (response: any) => {
  uploading.value = false;
  progress.value = 100;
  uploadedImage.value = response;
  fetchImages();
  
  // 显示成功消息
  ElMessage.success('图片上传成功');
};

// 上传失败处理
const handleError = (error: any) => {
  uploading.value = false;
  ElMessage.error('图片上传失败');
  console.error('Upload error:', error);
};

// 获取所有已上传的图片
const fetchImages = async () => {
  try {
    const response = await axios.get('http://localhost:3001/api/images');
    images.value = response.data;
  } catch (error) {
    console.error('Error fetching images:', error);
  }
};

// 格式化文件大小
const formatSize = (bytes: number): string => {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1048576) return (bytes / 1024).toFixed(2) + ' KB';
  return (bytes / 1048576).toFixed(2) + ' MB';
};

// 格式化日期
const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleString();
};

// 组件挂载时获取已上传的图片
onMounted(() => {
  fetchImages();
});
</script>

<style scoped>
/* 组件样式 */
</style>