<script setup>
import { ref, defineProps } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const hoverStates = ref(Array(5).fill(false));
const navNames = ["知茶", "寻茶", "泡茶", "戏茶", "茶道"];
const routePaths = [
  '/know',
  '/famous',
  '/paocha',
  '/xicha',
  '/cengci'
];

// 添加 props 接收当前路径
const props = defineProps({
  currentPath: {
    type: String,
    required: true
  }
});

const getImageUrl = (name, isHover, index) => {
  // 判断是否为当前激活状态
  const isActive = routePaths[index] === props.currentPath;
  // 激活状态或悬停状态都使用带 1 的图片
  return new URL(`../assets/${name}${(isActive || isHover) ? '1' : ''}.png`, import.meta.url).href;
};
</script>

<template>
  <div class="navigation_container">
    <div class="cha_logo"></div>
    <div
      v-for="(_, index) in 5"
      :key="index"
      :class="`nav nav_${index + 1}`"
      @mouseover="hoverStates[index] = true"
      @mouseleave="hoverStates[index] = false"
      @click="router.push(routePaths[index])"
      :style="{
        backgroundImage: `url(${getImageUrl(
          navNames[index],
          hoverStates[index],
          index
        )})`,
      }"
    ></div>
  </div>
</template>

<style scoped>
.navigation_container {
  position: absolute;
  top: 0%;
  right: 0%;
  width: 85%;
  height: 10%;
  z-index: 999;
}
.cha_logo {
  position: absolute;
  top: 19.1%;
  right: 1.3%;
  width: 4.4%;
  height: 72.1%;
  background-image: url(src/assets/茶.png);
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
}
.nav {
  cursor: pointer;
  position: absolute;
  width: 13.9%;
  height: 61%;
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
}
.nav_1 {
  top: 28%;
  left: 0.1%;
}
.nav_2 {
  top: 28%;
  left: 19%;
}
.nav_3 {
  top: 28%;
  left: 38.8%;
}
.nav_4 {
  top: 28%;
  left: 58.5%;
}
.nav_5 {
  top: 28%;
  left: 77.4%;
}
</style>