<script setup>
// 定义接收背景图路径的 props
const props = defineProps({
  bgImage: {
    type: String,
    required: true // 强制要求传入背景图路径
  }
})
</script>

<template>
  <div class="background-container">
    <div
      class="background-content"
      :style="{ backgroundImage: `url(${bgImage})` }"
    ></div>
    <!-- 插槽：允许页面内容叠加在背景上 -->
    <slot></slot>
  </div>
</template>

<style scoped>
/* 优化后的精简样式 */
.background-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: 1;
}

.background-content {
  background-size: 100% 100%; /* 关键修改 */
  background-repeat: no-repeat;
  background-position: center;
  height: 100%;
}
</style>