<script setup>
import { ref, computed } from 'vue';
defineProps({
  isActive: Boolean,
  index: Number,
});


// 定义图片路径数组
const imageUrls = [
  new URL('@/assets/select/1.png', import.meta.url).href,
  new URL('@/assets/select/2.png', import.meta.url).href,
  new URL('@/assets/select/3.png', import.meta.url).href,
  new URL('@/assets/select/4.png', import.meta.url).href,
  new URL('@/assets/select/5.png', import.meta.url).href,
];

// 当前显示的图片索引
const currentImageIndex = ref(0);

// 获取当前图片
const currentImage = computed(() => imageUrls[currentImageIndex.value]);

// 定义一个 ref 来跟踪是否点击了 .yuanquan
const isExpanded = ref(false);

// 点击事件处理函数
const handleClick = () => {
  isExpanded.value = !isExpanded.value;
};
</script>

<template>
  <div class="yuanquan" :class="{ expanded: isActive }">
    <img :src="imageUrls[index]" class="image" />
  </div>
</template>

<style scoped>
.yuanquan {
  width: 70%;
  height: 70%;
  transition: all 0.3s ease;
  cursor: pointer;
  position: relative;
}

.yuanquan.expanded {
  width: 100%;
  height: 100%;
}

.image {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform 0.3s ease;
}
</style> 