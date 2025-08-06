<script setup>
import { ref } from 'vue';
import cha_bg from '../components/cha_bg.vue';
import cha_navigation from '../components/cha_navigation.vue'
import cha_sidebar from '../components/cha_sidebar.vue'

const getAssetUrl = (path) => {
  const modules = import.meta.glob('@/assets/**/*', { eager: true })
  const imagePath = Object.keys(modules).find(key => key.includes(path))
  return modules[imagePath]?.default || ''
}
const paths = [
  { icon: getAssetUrl('public/茶的起源.png'), path: "/know" },
  { icon: getAssetUrl('public/生长基础.png'), path: "/shengzhang" },
  { icon: getAssetUrl('public/制作过程.png'), path: "/zhizuo" },
  { icon: getAssetUrl('public/六大茶类.png'), path: "/liu" },
]


const flippedStates = ref([false, false, false]);

const toggleFlip = (index) => {
  flippedStates.value[index] = !flippedStates.value[index];
};

const texts = [
  "药用",
  "贡品",
  "饮用",
]
</script>

<template>
  <cha_bg bgImage="src/assets/qiyuan/bg.png" />
  <cha_sidebar :paths="paths" :currentIndex="1"></cha_sidebar>
  <cha_navigation currentPath="/know"></cha_navigation>
  <div class="container">
    <div
      v-for="(_, index) in 3"
      :key="index"
      class="card"
      @click="toggleFlip(index)"
      :class="{ flipped: flippedStates[index] }"
    >
      <div class="card-inner">
        <div
          class="card-front"
          :style="`background-image: url(/src/assets/qiyuan/卡${
            index + 1
          }.png)`"
        ></div>
        <div
          class="card-back"
          :style="`background-image: url(/src/assets/qiyuan/卡${
            index + 1
          }正.png)`"
        >
          <span class="left_1"></span>
          <span class="left_2"></span>
          <span class="left_3"></span>
          <span class="span_text">{{ texts[index] }}</span>
          <span class="right_1"></span>
          <span class="right_2"></span>
          <span class="right_3"></span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.container {
  display: flex;
  justify-content: space-between;
  position: absolute;
  top: 28%;
  left: 17.3%;
  width: 67%;
  height: 53.2%;
  z-index: 2;
  perspective: 1000px; /* 添加3D透视 */
}

.card {
  width: 31.9%;
  height: 100%;
  cursor: pointer;
  transition: transform 0.6s;
  transform-style: preserve-3d; /* 保留3D变换 */
  position: relative;
}

.card.flipped {
  transform: rotateY(180deg);
}

.card-inner {
  width: 100%;
  height: 100%;
  position: relative;
  transform-style: preserve-3d;
}

.card-front,
.card-back {
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden; /* 隐藏背面 */
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
}

.card-back {
  transform: rotateY(180deg); /* 初始时背面朝后 */
}
.left_1,
.left_2,
.left_3 {
  position: absolute;
  background-image: url(/src/assets/qiyuan/left.png);
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
  width: 7.6%;
  height: 5.5%;
}
.left_1 {
  left: 12%;
  bottom: -15.7%;
}
.left_2 {
  left: 20%;
  bottom: -15.7%;
}
.left_3 {
  left: 28%;
  bottom: -15.7%;
}
.span_text {
  font-family: 'STXinwei';
  position: absolute;
  left: 41%;
  bottom: -17%;
  font-size: 2vw;
}
.right_1,
.right_2,
.right_3 {
  position: absolute;
  background-image: url(/src/assets/qiyuan/right.png);
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
  width: 7.6%;
  height: 5.5%;
}
.right_1 {
  right: 29%;
  bottom: -15.1%;
}
.right_2 {
  right: 21%;
  bottom: -15.1%;
}
.right_3 {
  right: 13%;
  bottom: -15.1%;
}
</style>