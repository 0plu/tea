<script setup>
import cha_bg from '../components/cha_bg.vue'
import cha_sidebar from '../components/cha_sidebar.vue'
import cha_navigation from '../components/cha_navigation.vue';

const paths = [
  { icon: "src/assets/public/饮茶的层次.png", path: "/cengci" },
  { icon: "src/assets/public/茶道解释.png", path: "/jieshi" },
  { icon: "src/assets/public/茶文化知识.png", path: "/zhishi" },
]
</script>

<template>
  <cha_bg bgImage="src/assets/jieshi/bg.jpg"></cha_bg>
  <cha_navigation currentPath="/cengci"></cha_navigation>
  <cha_sidebar :paths="paths" :currentIndex="2"></cha_sidebar>

  <div class="cha_video">
    <video
      src="/src/assets/jieshi/茶道.mp4"
      class="video-element"
      controls
    ></video>
  </div>
</template>

<style scoped>
.cha_video {
  position: absolute;
  bottom: 12%;
  right: 3.1%;
  width: 32.9%;
  height: 34.9%;
  z-index: 2;
}
.video-element {
  width: 100%; /* 宽度填充父容器 */
  height: 100%;
  object-fit: fill;
}
</style>