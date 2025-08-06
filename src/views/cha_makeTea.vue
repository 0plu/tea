<script setup>
import { ref, onMounted, watch } from 'vue';
import cha_bg from '@/components/cha_bg.vue'
import { Swiper, SwiperSlide } from 'swiper/vue';
import { EffectCube } from 'swiper/modules';

// 导入样式
import 'swiper/css'
import 'swiper/css/effect-cube'

const modules = [EffectCube]
const swiperInstance = ref(null)
const activeIndex = ref(0)
const imagesLoaded = ref(false) // 新增加载状态
// 新增响应式变量
const showWenzi = ref(false)
const currentWenziIndex = ref(0)

const slides = [
  '/src/assets/makeTea/bplibei.png',
  '/src/assets/makeTea/gaiwan.png',
  '/src/assets/makeTea/zshahu.png',
];
const titleImg = [
  '/src/assets/makeTea/bolibeipaocha.png',
  '/src/assets/makeTea/gaiwanpaocha.png',
  '/src/assets/makeTea/zishahupaocha.png',
]

const yeImg = [
  '/src/assets/makeTea/1.png',
  '/src/assets/makeTea/2.png',
  '/src/assets/makeTea/3.png',
]

const wenziImg = [
  '/src/assets/makeTea/boli_1.png',
  '/src/assets/makeTea/boli_2.png',
  '/src/assets/makeTea/boli_3.png',
  '/src/assets/makeTea/boli_4.png',
  '/src/assets/makeTea/boli_5.png',
  '/src/assets/makeTea/boli_6.png',
  '/src/assets/makeTea/boli_7.png',
  '/src/assets/makeTea/boli_8.png',
  '/src/assets/makeTea/boli_9.png',
  '/src/assets/makeTea/boli_10.png',
  '/src/assets/makeTea/gaiwan_1.png',
  '/src/assets/makeTea/gaiwan_2.png',
  '/src/assets/makeTea/gaiwan_3.png',
  '/src/assets/makeTea/gaiwan_4.png',
  '/src/assets/makeTea/gaiwan_5.png',
  '/src/assets/makeTea/gaiwan_6.png',
  '/src/assets/makeTea/gaiwan_7.png',
  '/src/assets/makeTea/gaiwan_8.png',
  '/src/assets/makeTea/gaiwan_9.png',
  '/src/assets/makeTea/gaiwan_10.png',
  '/src/assets/makeTea/zishahu_1.png',
  '/src/assets/makeTea/zishahu_2.png',
  '/src/assets/makeTea/zishahu_3.png',
  '/src/assets/makeTea/zishahu_4.png',
  '/src/assets/makeTea/zishahu_5.png',
  '/src/assets/makeTea/zishahu_6.png',
  '/src/assets/makeTea/zishahu_7.png',
  '/src/assets/makeTea/zishahu_8.png',
  '/src/assets/makeTea/zishahu_9.png',
  '/src/assets/makeTea/zishahu_10.png',
]

// 合并所有需要预加载的图片
const allImages = [
  ...slides,
  ...titleImg,
  ...yeImg,
  ...wenziImg,
  // 背景图片也加入预加载
  'src/assets/makeTea/bg.jpg'
]

// 增强型预加载函数
const preloadImages = () => {
  const promises = allImages.map(src => {
    return new Promise((resolve, reject) => {
      const img = new Image()
      img.src = src
      img.onload = () => {
        console.log(`Loaded: ${src}`) // 调试用加载日志
        resolve()
      }
      img.onerror = (err) => {
        console.error(`Failed to load: ${src}`, err)
        reject(err)
      }
    })
  })

  Promise.all(promises)
    .then(() => {
      imagesLoaded.value = true
      console.log('All images preloaded') // 加载完成日志
    })
    .catch((error) => {
      console.error('Some images failed to load:', error)
      imagesLoaded.value = true // 即使有失败也继续显示
    })
}
// 组件挂载时预加载图片
onMounted(preloadImages)

// 处理幻灯片切换
const handleSlideChange = (swiper) => {
  // 处理循环模式下的真实索引
  activeIndex.value = swiper.realIndex;
}
// 点击按钮处理函数
// 修改后的点击处理函数
const handleButtonClick = (absoluteIndex) => {
  currentWenziIndex.value = absoluteIndex
  showWenzi.value = true
}
// 新增处理ye点击的方法
const handleYeClick = (yeIndex) => {
  // 根据当前茶具类型计算按钮索引偏移
  const baseIndex = activeIndex.value * 10
  handleButtonClick(baseIndex + yeIndex)
}
// 监听轮播图切换
watch(activeIndex, () => {
  showWenzi.value = false // 切换轮播图时隐藏文字
})
</script>

<template>
  <cha_bg bgImage="src/assets/makeTea/paochabeijing.jpg"></cha_bg>

  <div
    class="makeTea_title"
    :style="{ backgroundImage: `url(${titleImg[activeIndex]})` }"
  ></div>

  <div
    class="makeTea_ye"
    :style="{ backgroundImage: `url(${yeImg[activeIndex]})` }"
  >
    <div
      v-for="index in 10"
      :key="index"
      :class="`ye ye_${index}`"
      @click="handleYeClick(index - 1)"
    ></div>
  </div>

  <div
    class="wenzi"
    v-if="showWenzi"
    :style="{ backgroundImage: `url(${wenziImg[currentWenziIndex]})` }"
  ></div>

  <div class="btnAll">
    <div class="boliBtn" v-if="activeIndex === 0">
      <div
        v-for="index in 10"
        :key="index"
        @click="handleButtonClick(index - 1)"
        :class="`boli boli_${index}`"
      ></div>
    </div>

    <div class="gaiwanBtn" v-else-if="activeIndex === 1">
      <div
        v-for="index in 10"
        :key="index"
        @click="handleButtonClick(10 + index - 1)"
        :class="`gaiwan gaiwan_${index}`"
      ></div>
    </div>

    <div class="zishahuBtn" v-else>
      <div
        v-for="index in 10"
        :key="index"
        @click="handleButtonClick(20 + index - 1)"
        :class="`zishahu zishahu_${index}`"
      ></div>
    </div>
  </div>

  <swiper
    effect="cube"
    :grab-cursor="true"
    :loop="true"
    :cube-effect="{
      shadow: false,
      slideShadows: false,
      shadowOffset: 0,
      shadowScale: 0,
    }"
    :modules="modules"
    class="mySwiper"
    @swiper="(swiper) => (swiperInstance = swiper)"
    @slide-change="handleSlideChange"
  >
    <swiper-slide v-for="(slide, index) in slides" :key="index">
      <img :src="slide" />
    </swiper-slide>
  </swiper>
</template>

<style scoped>
.makeTea_title {
  position: absolute;
  top: 21.7%;
  left: 32.5%;
  width: 35.8%;
  height: 7.6%;
  background-position: center;
  background-size: 100% 100%;
  background-repeat: no-repeat;
  z-index: 2;
}
.makeTea_ye {
  position: absolute;
  top: 0%;
  left: 0%;
  width: 100%;
  height: 100%;
  background-position: center;
  background-repeat: no-repeat;
  background-size: 100% 100%;
  z-index: 3;
}
.ye {
  cursor: pointer;
  position: absolute;
  /* background-color: rgba(0, 0, 0, 0.5); */
  z-index: 3;
  width: 5.3%;
  height: 7.6%;
}
.ye_1 {
  left: 20.4%;
  top: 57.8%;
}
.ye_2 {
  left: 27.3%;
  top: 62.3%;
}
.ye_3 {
  left: 32.9%;
  top: 56%;
}
.ye_4 {
  left: 42.4%;
  top: 56.1%;
}
.ye_5 {
  left: 51.2%;
  top: 62.3%;
}
.ye_6 {
  right: 34.9%;
  top: 54.7%;
}
.ye_7 {
  right: 26.8%;
  top: 57%;
}
.ye_8 {
  right: 17.8%;
  top: 63.7%;
}
.ye_9 {
  right: 10.1%;
  top: 55.6%;
}
.ye_10 {
  right: 1.5%;
  top: 58.6%;
}
.wenzi {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-repeat: no-repeat;
  background-size: 100% 100%;
  background-position: center;
  z-index: 2;
  pointer-events: none;
}
.boli {
  cursor: pointer;
  position: absolute;
  /* background-color: rgba(255, 0, 0, 0.5); */
  z-index: 3;
}
.boli_1 {
  left: 20.4%;
  top: 52.3%;
  width: 6.7%;
  height: 3.5%;
}
.boli_2 {
  left: 26.1%;
  top: 69.3%;
  width: 7.1%;
  height: 3.7%;
}
.boli_3 {
  left: 33%;
  top: 50.6%;
  width: 3.5%;
  height: 3.7%;
}
.boli_4 {
  left: 42.1%;
  top: 62.3%;
  width: 5.1%;
  height: 3.7%;
}
.boli_5 {
  left: 51.1%;
  top: 69.3%;
  width: 6.9%;
  height: 3.7%;
}
.boli_6 {
  right: 35.2%;
  top: 61.3%;
  width: 3.5%;
  height: 3.7%;
}
.boli_7 {
  right: 25.8%;
  top: 51.6%;
  width: 5%;
  height: 3.5%;
}
.boli_8 {
  right: 18.2%;
  top: 71.3%;
  width: 3.2%;
  height: 3.7%;
}
.boli_9 {
  right: 10.4%;
  top: 50.9%;
  width: 5.3%;
  height: 3.7%;
}
.boli_10 {
  right: 0.5%;
  top: 68.6%;
  width: 10.3%;
  height: 3.7%;
}
.gaiwan {
  cursor: pointer;
  position: absolute;
  /* background-color: rgba(122, 0, 0, 0.5); */
  z-index: 3;
}
.gaiwan_1 {
  left: 20.4%;
  top: 52.3%;
  width: 6.7%;
  height: 3.5%;
}
.gaiwan_2 {
  left: 24.9%;
  top: 69.9%;
  width: 10.6%;
  height: 3%;
}
.gaiwan_3 {
  left: 32.6%;
  top: 51.2%;
  width: 3.5%;
  height: 3.1%;
}
.gaiwan_4 {
  left: 43%;
  top: 62.7%;
  width: 3.3%;
  height: 3.2%;
}
.gaiwan_5 {
  left: 52.9%;
  top: 69.9%;
  width: 3.1%;
  height: 3%;
}
.gaiwan_6 {
  right: 35.2%;
  top: 62%;
  width: 3.4%;
  height: 3.1%;
}
.gaiwan_7 {
  right: 27.3%;
  top: 51.8%;
  width: 3.4%;
  height: 3.4%;
}
.gaiwan_8 {
  right: 18.2%;
  top: 72.1%;
  width: 3.2%;
  height: 2.7%;
}
.gaiwan_9 {
  right: 11.5%;
  top: 51.4%;
  width: 3.5%;
  height: 2.9%;
}
.gaiwan_10 {
  right: 0.5%;
  top: 69.1%;
  width: 10.3%;
  height: 2.9%;
}
.zishahu {
  cursor: pointer;
  position: absolute;
  /* background-color: rgba(255, 0, 0, 0.5); */
  z-index: 3;
}
.zishahu_1 {
  left: 20.4%;
  top: 52.3%;
  width: 7%;
  height: 3.5%;
}
.zishahu_2 {
  left: 28%;
  top: 69.9%;
  width: 3.5%;
  height: 3%;
}
.zishahu_3 {
  left: 32.6%;
  top: 51.2%;
  width: 3.5%;
  height: 3.1%;
}
.zishahu_4 {
  left: 43%;
  top: 62.7%;
  width: 3.3%;
  height: 3.2%;
}
.zishahu_5 {
  left: 52.7%;
  top: 69.9%;
  width: 3.4%;
  height: 3%;
}
.zishahu_6 {
  right: 35.2%;
  top: 62%;
  width: 3.4%;
  height: 3.1%;
}
.zishahu_7 {
  right: 26.8%;
  top: 51.8%;
  width: 3.2%;
  height: 3.2%;
}
.zishahu_8 {
  right: 18.1%;
  top: 71.8%;
  width: 3.4%;
  height: 3.2%;
}
.zishahu_9 {
  right: 11.2%;
  top: 51.4%;
  width: 3.1%;
  height: 2.9%;
}
.zishahu_10 {
  right: 2.7%;
  top: 67.9%;
  width: 3%;
  height: 2.9%;
}
.swiper {
  width: 16.2%;
  height: 35%;
  position: absolute;
  left: 2%;
  top: 44%;
  z-index: 3;
  /* background-color: #fff; */
}

.swiper-slide {
  display: flex !important; /* 启用 flex 布局 */
  justify-content: center; /* 水平居中 */
  align-items: center; /* 垂直居中 */
  background: transparent !important; /* 移除背景 */
}
.swiper-slide img {
  display: block;
  max-width: 90%; /* 限制最大宽度 */
  max-height: 90%; /* 限制最大高度 */
  width: auto; /* 保持原始宽高比 */
  height: auto;
  object-fit: contain; /* 完整显示图片 */
  margin: auto;
}
</style>