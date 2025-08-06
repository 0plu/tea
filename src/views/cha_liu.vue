<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'
import { ref, onMounted, nextTick } from 'vue';
import cha_bg from '@/components/cha_bg.vue'
import cha_navigation from '../components/cha_navigation.vue'
import cha_sidebar from '../components/cha_sidebar.vue'

// 动态资源加载函数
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
// 状态管理
const showElements = ref(true)
const showContent = ref(false)
const currentBg = ref('bg.png')
const currentLiuBg = ref('')
const currentTextBg = ref('')
const currentIndex = ref(0)
const containerOpacity = ref(0)


// Canvas相关
const canvasImages = [
  '/src/assets/liu/1.png',
  '/src/assets/liu/2.png',
  '/src/assets/liu/3.png',
  '/src/assets/liu/4.png',
  '/src/assets/liu/5.png',
  '/src/assets/liu/6.png',
];
const canvasRefs = ref([])

// Swiper相关
const swiperInstance = ref(null)
const images = [
  { src: new URL('@/assets/liu/c1.png', import.meta.url).href },
  { src: new URL('@/assets/liu/c2.png', import.meta.url).href },
  { src: new URL('@/assets/liu/c3.png', import.meta.url).href },
  { src: new URL('@/assets/liu/c4.png', import.meta.url).href },
  { src: new URL('@/assets/liu/c5.png', import.meta.url).href },
  { src: new URL('@/assets/liu/c6.png', import.meta.url).href },
]

const handleClick = (index) => {
  // 确保参数有效性
  if (index < 0 || index > 5) return

  showElements.value = false
  showContent.value = true // 强制更新状态
  currentBg.value = 'bg2.png'
  currentIndex.value = index
  containerOpacity.value = 1

  // 使用动态导入确保路径正确
  currentLiuBg.value = new URL(`/src/assets/liu/${index + 1}.png`, import.meta.url).href
  currentTextBg.value = new URL(`/src/assets/liu/d${index + 1}.png`, import.meta.url).href

  // 添加延迟确保Swiper初始化完成
  nextTick(() => {
    if (swiperInstance.value) {
      swiperInstance.value.slideToLoop(index, 300)
    }
  })
}


// 修复Canvas点击处理
const initCanvas = async (canvas, index) => {
  await nextTick()
  const ctx = canvas.getContext('2d')
  const img = new Image()

  img.onload = () => {
    // 添加尺寸校验
    if (img.width === 0 || img.height === 0) {
      console.error('图片尺寸异常')
      return
    }

    canvas.width = img.width
    canvas.height = img.height
    ctx.drawImage(img, 0, 0)

    canvas.onclick = (e) => {
      const rect = canvas.getBoundingClientRect()
      // 添加安全校验
      if (rect.width === 0 || rect.height === 0) return

      const scaleX = img.width / rect.width
      const scaleY = img.height / rect.height

      // 限制坐标范围
      const x = Math.max(0, Math.min(img.width - 1, (e.clientX - rect.left) * scaleX))
      const y = Math.max(0, Math.min(img.height - 1, (e.clientY - rect.top) * scaleY))

      try {
        const pixel = ctx.getImageData(x, y, 1, 1).data
        if (pixel[3] > 0) handleClick(index)
      } catch (e) {
        console.error('像素获取失败:', e)
      }
    }
  }
  img.src = canvasImages[index]
}

onMounted(() => {
  canvasRefs.value.forEach((canvas, index) => {
    if (canvas) initCanvas(canvas, index)
  })
})

// Swiper配置
const swiperParams = {
  slidesPerView: 3,
  spaceBetween: 30,
  loop: true,
  centeredSlides: true,
  speed: 300,
  // 优化loop配置
  loopAdditionalSlides: 3,
  loopedSlides: 6,
  loopPreventsSliding: true,
  // 禁用初始化回调
  init: false
  // on: {
  //   slideChange: (swiper) => {
  //     console.log('当前realIndex:', swiper.realIndex)
  //     console.log('当前activeIndex:', swiper.activeIndex)
  //     currentIndex.value = swiper.activeIndex % 6
  //     nextTick(() => {
  //       currentLiuBg.value = new URL(`/src/assets/liu/${currentIndex.value + 1}.png`, import.meta.url).href
  //       currentTextBg.value = new URL(`/src/assets/liu/d${currentIndex.value + 1}.png`, import.meta.url).href
  //     })
  //   }
  // }
}
const isInitialized = ref(false)

const onSwiper = (swiper) => {
  swiperInstance.value = swiper
  // 延迟标记初始化完成
  setTimeout(() => {
    isInitialized.value = true
  }, 500)
}

// 修改slideChange事件处理
const onSlideChange = (swiper) => {
  if (!isInitialized.value) return

  // 使用realIndex作为真实索引
  currentIndex.value = swiper.realIndex
  updateBackgrounds()
}

// 单独封装背景更新逻辑
const updateBackgrounds = () => {
  nextTick(() => {
    currentLiuBg.value = new URL(`/src/assets/liu/${currentIndex.value + 1}.png`, import.meta.url).href
    currentTextBg.value = new URL(`/src/assets/liu/d${currentIndex.value + 1}.png`, import.meta.url).href
  })
}
</script>

<template>
  <cha_bg :bgImage="`/src/assets/liu/${currentBg}`"></cha_bg>
  <cha_navigation currentPath="/know"></cha_navigation>
  <cha_sidebar :paths="paths" :currentIndex="4"></cha_sidebar>

  <canvas
    v-for="(_, index) in 6"
    :key="index"
    :class="`hex-canvas hex-canvas_${index + 1}`"
    :ref="(el) => (canvasRefs[index] = el)"
    v-show="showElements"
  />

  <div
    v-for="(_, index) in 6"
    :key="index"
    :class="`title title_${index + 1}`"
    v-show="showElements"
    @click="handleClick(index)"
    :style="{ backgroundImage: `url('/src/assets/liu/e${index + 1}.png')` }"
  />

  <div
    class="liu_container"
    :style="{ backgroundImage: `url(${currentLiuBg})` }"
    v-show="showContent === true"
  />

  <div
    class="text"
    :style="{ backgroundImage: `url(${currentTextBg})` }"
    v-show="showContent === true"
  />
  <div
    id="container"
    :style="{
      opacity: containerOpacity,
      visibility: containerOpacity > 0 ? 'visible' : 'hidden',
    }"
  >
    <Swiper
      class="my-swiper"
      v-bind="swiperParams"
      @swiper="onSwiper"
      @slide-change="onSlideChange"
    >
      <SwiperSlide v-for="n in 6" :key="n" :virtual-index="n % 6">
        <div class="swiper-slide-content">
          <img :src="images[n % 6].src" class="slide-image" draggable="false" />
        </div>
      </SwiperSlide>
    </Swiper>
  </div>
</template>

<style scoped>
.liu_container,
.text {
  display: block !important; /* 覆盖原有隐藏样式 */
  opacity: 1 !important;
}
[v-show='true'] {
  display: block !important;
  visibility: visible !important;
}
.hex-canvas {
  cursor: pointer;
  position: absolute;
  width: 12.9%;
  height: 22.3%;
  z-index: 3;
  transition: all 0.3s ease;
  /* 调整布局方式（按需修改） */
}
.hex-canvas:hover {
  transform: scale(1.05);
}
.hex-canvas_1 {
  top: 30.6%;
  right: 32.7%;
}
.hex-canvas_2 {
  top: 30.6%;
  right: 17.8%;
}
.hex-canvas_3 {
  top: 30.6%;
  right: 3.4%;
}
.hex-canvas_4 {
  top: 58%;
  right: 32.7%;
}
.hex-canvas_5 {
  top: 58%;
  right: 17.8%;
}
.hex-canvas_6 {
  top: 58%;
  right: 3.4%;
}

.title {
  cursor: pointer;
  position: absolute;
  width: 6.7%;
  height: 5%;
  z-index: 3;
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
  transition: all 0.3s ease;
}
.title:hover {
  transform: scale(1.1);
}
.title_1 {
  top: 52.6%;
  right: 36.1%;
}
.title_2 {
  top: 52.6%;
  right: 21.2%;
}
.title_3 {
  top: 52.6%;
  right: 6.8%;
}
.title_4 {
  top: 80.3%;
  right: 36.1%;
}
.title_5 {
  top: 80.3%;
  right: 21.2%;
}
.title_6 {
  top: 80.3%;
  right: 6.8%;
}
.liu_container {
  position: absolute;
  top: 27.2%;
  left: 13.6%;
  width: 24.6%;
  height: 43.5%;
  z-index: 2;
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
}

/* 容器样式 */
#container {
  width: 34%;
  height: 14%;
  position: absolute;
  bottom: 16%;
  left: 8.4%;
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
  transform: scale(1.3) translateZ(0); /* 启用硬件加速 */
}

/* 非激活状态样式 */
.swiper-slide:not(.swiper-slide-active) .swiper-slide-content {
  transform: scale(0.9) translateZ(0); /* 启用硬件加速 */
}

.text {
  position: absolute;
  bottom: 12%;
  right: 2.8%;
  width: 53.2%;
  height: 66.7%;
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
  z-index: 2;
}
</style>
