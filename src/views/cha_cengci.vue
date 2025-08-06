<script setup>
import { ref } from 'vue'
import cha_bg from '../components/cha_bg.vue'
import cha_navigation from '../components/cha_navigation.vue'
import cha_sidebar from '../components/cha_sidebar.vue'

const paths = [
  { icon: "src/assets/public/饮茶的层次.png", path: "/cengci" },
  { icon: "src/assets/public/茶道解释.png", path: "/jieshi" },
  { icon: "src/assets/public/茶文化知识.png", path: "/zhishi" },
]
const textsVisible = ref([false, false, false, false])

function toggleText(index) {
  textsVisible.value[index] = !textsVisible.value[index]
}
</script>

<template>
  <cha_bg bgImage="src/assets/cengci/茶道前序背景.png"></cha_bg>
  <cha_navigation currentPath="/cengci"></cha_navigation>
  <cha_sidebar :paths="paths" :currentIndex="1"></cha_sidebar>

  <div class="cha_all">
    <div
      v-for="(_, index) in 4"
      :key="index"
      :class="`cha cha_${index + 1}`"
      @click="toggleText(index)"
    ></div>
  </div>

  <transition name="fade">
    <div class="cha_1_text" v-show="textsVisible[0]"></div>
  </transition>
  <transition name="fade">
    <div class="cha_2_text" v-show="textsVisible[1]"></div>
  </transition>
  <transition name="fade">
    <div class="cha_3_text" v-show="textsVisible[2]"></div>
  </transition>
  <transition name="fade">
    <div class="cha_4_text" v-show="textsVisible[3]"></div>
  </transition>
</template>

<style scoped>
/* 原有样式保持不变 */
.cha_all {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 2;
}
.cha {
  cursor: pointer;
  position: absolute;
  width: 4.1%;
  height: 6.3%;
  clip-path: polygon(0 0, 100% 0, 50% 100%);
}
.cha_1 {
  bottom: 30.1%;
  right: 66.2%;
}
.cha_2 {
  bottom: 30.1%;
  right: 49.5%;
}
.cha_3 {
  bottom: 30.1%;
  right: 33%;
}
.cha_4 {
  bottom: 30.1%;
  right: 16.9%;
}
.cha_1_text,
.cha_2_text,
.cha_3_text,
.cha_4_text {
  position: absolute;
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
  z-index: 2;
}
.cha_1_text {
  bottom: 23.1%;
  right: 65%;
  width: 6.5%;
  height: 2.8%;
  background-image: url('src/assets/cengci/喝茶.png');
}
.cha_2_text {
  bottom: 14.3%;
  right: 45.9%;
  width: 9.9%;
  height: 11.5%;
  background-image: url('src/assets/cengci/品茶.png');
}
.cha_3_text {
  bottom: 10.6%;
  right: 30%;
  width: 9.9%;
  height: 16%;
  background-image: url('src/assets/cengci/茶艺.png');
}
.cha_4_text {
  bottom: 10.6%;
  right: 14.3%;
  width: 9.9%;
  height: 16%;
  background-image: url('src/assets/cengci/茶道.png');
}

/* 添加过渡效果 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>