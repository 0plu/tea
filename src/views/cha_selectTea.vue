<script setup>
import { ref, nextTick } from 'vue';
import cha_bg from '../components/cha_bg.vue'
import cha_yuanquan from '../components/cha_yuanquan.vue';
import { gsap } from 'gsap';

// 状态管理
const currentSelectedIndex = ref(-1);
const currentIndex = ref(1);
const introStates = ref(Array(5).fill(false));
const currentIntroIndex = ref(-1);
const isAnimating = ref(false); // 新增动画锁

const handleYuanquanClick = async (index) => {
  if (isAnimating.value || currentSelectedIndex.value === index) return;

  isAnimating.value = true;
  const prevIndex = currentSelectedIndex.value;
  currentSelectedIndex.value = index;

  try {
    await animateTransition(index);
  } finally {
    isAnimating.value = false;
  }
};

const animateTransition = async (newIndex) => {
  const tl = gsap.timeline();
  await nextTick();

  // 添加初始位置设置
  gsap.set(`#intro-${newIndex}`, { x: "-100%", immediateRender: true });

  // 处理首次点击时的背景动画
  if (currentIntroIndex.value === -1) {
    tl.to("#jingze_1", {
      x: "100vw",
      duration: 0.8,
      ease: "power2.inOut"
    });
  }

  // 旧intro移出
  if (currentIntroIndex.value !== -1) {
    const prevElement = document.getElementById(`intro-${currentIntroIndex.value}`);
    if (prevElement) {
      tl.to(prevElement, {
        x: "100vw",
        opacity: 0,
        duration: 0.8,
        ease: "power2.inOut"
      }, "<0.3");
    }
  }

  // 新intro准备
  const newElement = document.getElementById(`intro-${newIndex}`);
  if (!newElement) {
    console.error(`Element #intro-${newIndex} not found`);
    return;
  }

  // 修正动画参数
  tl.to(newElement, {
    x: "0", // 改为绝对数值
    opacity: 1,
    duration: 0.8,
    ease: "power2.out",
    onStart: () => {
      introStates.value[newIndex] = true;
    },
    onComplete: () => {
      // 强制重绘确保位置正确
      newElement.style.transform = "translateX(0)";
    }
  }, "<0.3");

  currentIntroIndex.value = newIndex;
};
const nextImage = () => {
  currentIndex.value = (currentIndex.value % 6) + 1;
};
</script>
<template>
  <cha_bg bgImage="src/assets/select/bg2.jpg"></cha_bg>
  <div class="container">
    <div id="jingze_1" :style="{ transform: 'translateX(0)' }"></div>

    <!-- 使用transition包裹每个图片，实现淡入淡出效果 -->
    <transition name="fade">
      <div v-if="currentIndex === 1" class="tu_1"></div>
    </transition>
    <transition name="fade">
      <div v-if="currentIndex === 2" class="tu_2"></div>
    </transition>
    <transition name="fade">
      <div v-if="currentIndex === 3" class="tu_3"></div>
    </transition>
    <transition name="fade">
      <div v-if="currentIndex === 4" class="tu_4"></div>
    </transition>
    <transition name="fade">
      <div v-if="currentIndex === 5" class="tu_5"></div>
    </transition>
    <transition name="fade">
      <div v-if="currentIndex === 6" class="tu_6"></div>
    </transition>
    <div
      v-for="(_, index) in 5"
      :key="index"
      :id="`intro-${index}`"
      class="intro"
      :style="{
        backgroundImage: `url(src/assets/select/hao${index + 1}.png)`,
      }"
    ></div>

    <div id="yuanquan_container">
      <div
        v-for="(_, index) in 5"
        :key="index"
        class="yuanquan-wrapper"
        @click="handleYuanquanClick(index)"
      >
        <cha_yuanquan
          :is-active="currentSelectedIndex === index"
          :index="index"
        />
      </div>
    </div>

    <div
      v-show="currentSelectedIndex !== -1"
      id="understand"
      @click="nextImage"
    ></div>
  </div>
</template>


<style scoped>
#jingze_1 {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url('@/assets/select/19.png');
  background-size: 100% 100%;
  background-position: center;
  background-repeat: no-repeat;
  transform: translateX(0);
  will-change: transform; /* 优化动画性能 */
}
.container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  min-width: 100%;
  min-height: 100%;
  object-fit: cover;
  z-index: 2;
}
/* 通用intro样式 */
.intro {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
  opacity: 0;
  transform: translateX(-100%); /* 强制初始位置 */
  will-change: transform, opacity;
  transition: none;
}
#understand {
  cursor: pointer;
  position: absolute;
  bottom: 2%;
  right: 5%;
  width: 8%; /* 宽度自适应父容器 */
  aspect-ratio: 21 / 11; /* 关键属性 */
  background-image: url('@/assets/select/select.png');
  background-size: 100% 100%;
  background-position: center;
  background-repeat: no-repeat;
}
#yuanquan_container {
  /* display: flex;
  flex-direction: column;
  justify-content: space-between; */
  width: 11%;
  height: 90%;
  position: absolute;
  top: 5%;
  left: 2%;
}

.yuanquan-wrapper {
  width: 100%;
  height: 20%;
  display: flex;
  justify-content: center;
  align-items: center;
  transition: transform 0.3s ease;
}

.tu_1,
.tu_2,
.tu_3,
.tu_4,
.tu_5,
.tu_6 {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  background-size: cover;
  background-position: center;
  min-width: 100%;
  min-height: 100%;
  object-fit: cover;
}

.tu_1 {
  background-image: url('@/assets/select/hua1.png');
}
.tu_2 {
  background-image: url('@/assets/select/hua2.png');
}
.tu_3 {
  background-image: url('@/assets/select/hua3.png');
}
.tu_4 {
  background-image: url('@/assets/select/hua4.png');
}
.tu_5 {
  background-image: url('@/assets/select/hua5.png');
}
.tu_6 {
  background-image: url('@/assets/select/hua6.png');
}

/* 淡入淡出动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.8s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>