<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue'
import cha_bg from '../components/cha_bg.vue'
import 'swiper/css'
import { ref, watch } from 'vue'
import cha_lunbo from '../components/cha_lunbo.vue'


// 图片数据（只有5张图片）
const images = [
  { src: new URL('@/assets/poem/26.png', import.meta.url).href, alt: 'Image 1' },
  { src: new URL('@/assets/poem/27.png', import.meta.url).href, alt: 'Image 2' },
  { src: new URL('@/assets/poem/28.png', import.meta.url).href, alt: 'Image 3' },
  { src: new URL('@/assets/poem/29.png', import.meta.url).href, alt: 'Image 4' },
  { src: new URL('@/assets/poem/30.png', import.meta.url).href, alt: 'Image 5' }
]

const swiperInstance = ref(null)
const currentIndex = ref(0)

const swiperParams = {
  slidesPerView: 5,
  spaceBetween: 30,
  centeredSlides: true,
  loop: true,
  watchSlidesProgress: true,
  loopAdditionalSlides: 10, // 增加循环缓冲区
  loopPreventsSliding: false, // 允许快速切换
  speed: 300, // 降低动画时间
  on: {
    slideChange: (swiper) => {
      currentIndex.value = swiper.realIndex
    }
  }
}

// 获取swiper实例
const onSwiper = (swiper) => {
  swiperInstance.value = swiper
  currentIndex.value = swiper.realIndex
}

// 处理点击事件
const handleSlideClick = (index) => {
  if (swiperInstance.value) {
    const targetRealIndex = index % images.length
    swiperInstance.value.slideToLoop(index, 300) // 明确指定切换速度
    console.log(targetRealIndex)
  }
}

// 监听滑动事件
const onSlideChange = (swiper) => {
  currentIndex.value = swiper.realIndex // 更新当前索引
  console.log(currentIndex.value % images.length)
}
</script>

<template>
  <cha_bg bgImage="src/assets/poem/teabg.jpg"></cha_bg>

  <div id="container">
    <Swiper
      class="my-swiper"
      v-bind="swiperParams"
      @swiper="onSwiper"
      @slideChange="onSlideChange"
    >
      <!-- 生成100个SwiperSlide，循环使用5张图片 -->
      <SwiperSlide
        v-for="n in 100"
        :key="n"
        @click="handleSlideClick(n - 1)"
        :class="{
          'active-slide': swiperInstance?.realIndex === (n - 1) % images.length,
        }"
      >
        <div class="swiper-slide-content" style="cursor: pointer">
          <img
            :src="images[(n - 1) % images.length].src"
            :alt="`Image ${((n - 1) % images.length) + 1}`"
            class="slide-image"
            draggable="false"
          />
        </div>
      </SwiperSlide>
    </Swiper>
  </div>

  <div id="lun_bo">
    <cha_lunbo :currentIndex="currentIndex % images.length"></cha_lunbo>
  </div>
</template>

<style scoped>
/* 容器样式 */
#container {
  width: 60vw; /* 宽度为视口宽度的60% */
  height: 20vh; /* 高度为视口高度的20% */
  position: absolute;
  top: 18vh; /* 从顶部偏移30% */
  left: 50%;
  transform: translateX(-50%);
  background-color: transparent; /* 背景透明 */
  overflow: hidden; /* 防止内容溢出 */
  z-index: 2;
}

/* Swiper容器样式 */
.my-swiper {
  width: 100%; /* 宽度占满父容器 */
  height: 100%; /* 高度占满父容器 */
}

/* 幻灯片内容样式 */
.swiper-slide-content {
  width: 100%;
  height: 100%; /* 高度占满父容器 */
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden; /* 防止图片溢出 */
}

/* 图片样式 */
.slide-image {
  width: 100%;
  height: 80%;
  -moz-user-select: none;
  -webkit-user-select: none;
  -ms-user-select: none;
  -khtml-user-select: none;
  user-select: none;
  object-fit: contain; /* 确保图片完整显示 */
}

/* 激活状态样式 */
.swiper-slide-active .swiper-slide-content,
.active-slide .swiper-slide-content {
  transform: scale(1.15) translateZ(0); /* 启用硬件加速 */
}

/* 非激活状态样式 */
.swiper-slide:not(.swiper-slide-active) .swiper-slide-content {
  transform: scale(0.9) translateZ(0); /* 启用硬件加速 */
}

#lun_bo {
  width: 90vw;
  height: 55vh;
  position: absolute;
  bottom: 5vh;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;
}
</style>