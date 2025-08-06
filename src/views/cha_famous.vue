<script setup>
import { onMounted, ref } from 'vue'
import { gsap } from 'gsap'
import cha_bg from '@/components/cha_bg.vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Scrollbar } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/scrollbar'
import cha_navigation from '../components/cha_navigation.vue'
import cha_sidebar from '../components/cha_sidebar.vue'

const paths = [
  { icon: "src/assets/public/中国名茶.png", path: "/famous" },
  { icon: "src/assets/public/中国茶文化传播.png", path: "/culture" },
]

const modules = [Scrollbar]

// 当前显示的图片组索引
const currentTeaIndex = ref(-1)
const activeProvince = ref(-1)

const teaSeedImg = [
  [
    '/src/assets/famous/江苏名茶1.png',
    '/src/assets/famous/江苏名茶2.png',
    '/src/assets/famous/江苏名茶3.png',
  ],
  [
    '/src/assets/famous/安徽名茶1.png',
    '/src/assets/famous/安徽名茶2.png',
    '/src/assets/famous/安徽名茶3.png',
    '/src/assets/famous/安徽名茶4.png',
    '/src/assets/famous/安徽名茶5.png',
    '/src/assets/famous/安徽名茶6.png',
  ],
  [
    '/src/assets/famous/浙江名茶1.png',
    '/src/assets/famous/浙江名茶2.png',
    '/src/assets/famous/浙江名茶3.png',
    '/src/assets/famous/浙江名茶4.png',
    '/src/assets/famous/浙江名茶5.png',
    '/src/assets/famous/浙江名茶6.png',
    '/src/assets/famous/浙江名茶7.png',
    '/src/assets/famous/浙江名茶8.png',
  ],
  [
    '/src/assets/famous/江西名茶1.png',
    '/src/assets/famous/江西名茶2.png',
    '/src/assets/famous/江西名茶3.png',
    '/src/assets/famous/江西名茶4.png',
  ],
  [
    '/src/assets/famous/河南名茶.png',
  ],
  [
    '/src/assets/famous/福建名茶1.png',
    '/src/assets/famous/福建名茶2.png',
  ],
  [
    '/src/assets/famous/湖南名茶1.png',
    '/src/assets/famous/湖南名茶2.png',
    '/src/assets/famous/湖南名茶3.png',
    '/src/assets/famous/湖南名茶4.png',
  ],
  [
    '/src/assets/famous/湖北名茶1.png',
    '/src/assets/famous/湖北名茶2.png',
  ],
  [
    '/src/assets/famous/广西名茶1.png',
    '/src/assets/famous/广西名茶2.png',
  ],
  [
    '/src/assets/famous/广东名茶.png',
  ],
  [
    '/src/assets/famous/四川名茶1.png',
    '/src/assets/famous/四川名茶2.png',
    '/src/assets/famous/四川名茶3.png',
  ],
  [
    '/src/assets/famous/云南名茶1.png',
    '/src/assets/famous/云南名茶2.png',
    '/src/assets/famous/云南名茶3.png',
  ],
  [
    '/src/assets/famous/贵州名茶1.png',
    '/src/assets/famous/贵州名茶2.png',
  ],
  [
    '/src/assets/famous/台湾名茶.png',
  ]
]
const texts = [
  "江苏名茶",
  "安徽名茶",
  "浙江名茶",
  "江西名茶",
  "河南名茶",
  "福建名茶",
  "湖南名茶",
  "湖北名茶",
  "广西名茶",
  "广东名茶",
  "四川名茶",
  "云南名茶",
  "贵州名茶",
  "台湾名茶",
]
const showTeaSeed = ref(false)
const handleProvinceClick = (index) => {
  activeProvince.value = index // 更新当前激活省份
  document.documentElement.style.overflowX = 'hidden'

  // 重置状态
  currentTeaIndex.value = index // 设置当前省份索引

  // 创建时间轴
  const tl = gsap.timeline()

  tl.to('.provinceTitle', {
    opacity: 0,
    duration: 0.5,
    ease: 'power2.inOut'
  })
    .to('.provinces', {
      top: '76.2%',
      duration: 0.5,
      ease: 'power2.inOut'
    }, '<') // 与上一个动画同时进行
    .to('.generalIntro', {
      opacity: 0,
      duration: 0.5,
      right: '-32.9%',
      ease: 'power2.inOut',
      onComplete: () => {
        if (!showTeaSeed.value) { showTeaSeed.value = true }
      }
    })
}
// 新增的初始化处理
const onSwiperInit = (swiper) => {
  swiper.scrollbar.init()
  swiper.scrollbar.updateSize()
}

// 在组件挂载时预加载所有图片
onMounted(() => {
  teaSeedImg.flat().forEach(imgSrc => {
    new Image().src = imgSrc
  })
})
const loadedIndices = ref({})

const handleImageLoad = (provinceIndex, imgIndex) => {
  if (!loadedIndices.value[provinceIndex]) {
    loadedIndices.value[provinceIndex] = []
  }
  loadedIndices.value[provinceIndex].push(imgIndex)
}
</script>

<template>
  <cha_bg bgImage="src/assets/famous/bg.jpg"> </cha_bg>
  <cha_navigation currentPath="/famous"></cha_navigation>
  <cha_sidebar :paths="paths" :currentIndex="1"></cha_sidebar>
  <div class="generalIntro"></div>
  <div class="provinceTitle"></div>
  <div class="provinces">
    <div
      v-for="(_, index) in 14"
      :key="index"
      :class="`province province_${index + 1}`"
      :style="{
        color: activeProvince === index ? '#48280c' : 'rgb(84, 107, 48)',
      }"
      @click="handleProvinceClick(index)"
    >
      {{ texts[index] }}
    </div>
  </div>
  <div class="teaSeed" :class="{ show: showTeaSeed }">
    <swiper
      v-if="currentTeaIndex >= 0"
      :key="currentTeaIndex"
      :scrollbar="{ hide: true, dragSize: 0 }"
      :modules="modules"
      :preloadImages="false"
      :lazy="true"
      class="mySwiper"
      @after-init="onSwiperInit"
    >
      <swiper-slide v-for="(img, i) in teaSeedImg[currentTeaIndex]" :key="i">
        <img
          :src="img"
          alt="名茶图片"
          loading="lazy"
          :style="{
            opacity: loadedIndices[currentTeaIndex]?.includes(i) ? 1 : 0,
          }"
          @load="handleImageLoad(currentTeaIndex, i)"
        />
      </swiper-slide>
    </swiper>
  </div>

  <div
    v-for="(_, index) in 14"
    :key="index"
    :class="`map_province map_province_${index + 1}`"
    @click="handleProvinceClick(index)"
  ></div>
</template>

<style scoped>
/* 添加过渡属性使动画更平滑 */
.provinceTitle,
.provinces,
.generalIntro {
  will-change: opacity, transform;
}
.generalIntro {
  position: absolute;
  top: 25.3%;
  right: 2.2%;
  width: 30.9%;
  height: 33.4%;
  /* background-color: rgba(0, 0, 0, 0.5); */
  background-image: url(src/assets/famous/general_intro.png);
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
  z-index: 2;
  transform: translateX(0); /* 初始化transform */
  will-change: transform; /* 优化动画性能 */
}
.provinceTitle {
  position: absolute;
  top: 64.4%;
  right: 13.7%;
  width: 19.3%;
  height: 3.8%;
  /* background-color: rgba(0, 0, 0, 0.5); */
  background-image: url(src/assets/famous/14个省份总结.png);
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
  z-index: 2;
}
.provinces {
  position: absolute;
  /* top: 76.2%; */
  top: 71.4%;
  right: 1.7%;
  width: 31.2%;
  height: 15.2%;
  /* background-color: rgba(0, 0, 0, 0.5); */
  /* background-image: url(src/assets/famous/14个省份类别.png);
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center; */
  z-index: 2;
}
.province {
  font-size: 1.5vw;
  font-family: 'STXinwei';
  cursor: pointer;
  position: absolute;
  width: 20%;
  height: 17%;
  color: rgb(84, 107, 48);
  transition: color 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  will-change: color;
  /* background-color: rgba(0, 0, 0, 0.5); */
}
.province:hover {
  color: #48280c !important;
}
.province_1 {
  top: 0%;
  left: 5.4%;
}
.province_2 {
  top: 0%;
  left: 30.4%;
}
.province_3 {
  top: 0%;
  left: 55.4%;
}
.province_4 {
  top: 0%;
  left: 80.4%;
}
.province_5 {
  top: 27%;
  left: 5.4%;
}
.province_6 {
  top: 27%;
  left: 30.4%;
}
.province_7 {
  top: 27%;
  left: 55.4%;
}
.province_8 {
  top: 27%;
  left: 80.4%;
}
.province_9 {
  top: 54%;
  left: 5.4%;
}
.province_10 {
  top: 54%;
  left: 30.4%;
}
.province_11 {
  top: 54%;
  left: 55.4%;
}
.province_12 {
  top: 81%;
  left: 5.4%;
}
.province_13 {
  top: 81%;
  left: 30.4%;
}
.province_14 {
  top: 81%;
  left: 55.4%;
}
.teaSeed {
  opacity: 0;
  position: absolute;
  top: 21.4%;
  right: 0%; /* 初始位置在屏幕外 */
  width: 34.9%;
  height: 50.1%;
  /* transition: all 0.5s ease; */
  z-index: 3; /* 确保在最上层 */
  visibility: hidden; /* 新增：彻底隐藏元素 */
}
.teaSeed.show {
  opacity: 1;
  visibility: visible; /* 显示时才可见 */
  right: 0%; /* 移入可视区域 */
}
.generalIntro,
.teaSeed {
  will-change: transform, opacity;
}
.swiper {
  width: 100%;
  height: 100%;
  isolation: isolate; /* 创建新的层叠上下文 */
}

.swiper-slide {
  text-align: center;
  font-size: 18px;
  background: #fff;

  /* Center slide text vertically */
  display: flex;
  justify-content: center;
  align-items: center;
}

.swiper-slide img {
  display: block;
  width: 100%;
  height: 100%;
  transition: opacity 0.3s ease;
}
.mySwiper {
  overflow: hidden !important;
  padding-bottom: 0 !important;
}
.mySwiper ::v-deep .swiper-scrollbar {
  display: none !important;
  height: 0 !important;
  opacity: 0 !important;
}
/* 修复滑动区域高度 */
.swiper-horizontal > .swiper-scrollbar {
  height: 0 !important;
}
.map_province {
  cursor: pointer;
  position: absolute;
  /* background-color: rgba(0, 0, 0, 0.5); */
  z-index: 2;
}
.map_province_1 {
  /* 江苏 */
  width: 1%;
  height: 6%;
  bottom: 32%;
  left: 46.6%;
}
.map_province_2 {
  /* 安徽 */
  width: 1%;
  height: 6%;
  bottom: 28.8%;
  left: 43.5%;
}
.map_province_3 {
  /* 浙江 */
  width: 3.2%;
  height: 2%;
  bottom: 25.1%;
  left: 46%;
}
.map_province_4 {
  /* 江西 */
  width: 1%;
  height: 6%;
  bottom: 18.6%;
  left: 42.7%;
}
.map_province_5 {
  /* 河南 */
  width: 3.2%;
  height: 2%;
  bottom: 35.2%;
  left: 39.1%;
}
.map_province_6 {
  /* 福建 */
  width: 1%;
  height: 6%;
  bottom: 16.1%;
  left: 45.2%;
}
.map_province_7 {
  /* 湖南 */
  width: 1%;
  height: 6%;
  bottom: 18.7%;
  left: 38.3%;
}
.map_province_8 {
  /* 湖北 */
  width: 3.2%;
  height: 2%;
  bottom: 28.6%;
  left: 38%;
}
.map_province_9 {
  /* 广西 */
  width: 6%;
  height: 1.6%;
  bottom: 12.5%;
  left: 32.5%;
}
.map_province_10 {
  /* 广东 */
  width: 3.2%;
  height: 2%;
  bottom: 12.5%;
  left: 40%;
}
.map_province_11 {
  /* 四川 */
  width: 1%;
  height: 6%;
  bottom: 25.2%;
  left: 28.3%;
}
.map_province_12 {
  /* 云南 */
  width: 3.2%;
  height: 2%;
  bottom: 13.5%;
  left: 26%;
}
.map_province_13 {
  /* 贵州 */
  width: 3.2%;
  height: 2%;
  bottom: 19.7%;
  left: 32%;
}
.map_province_14 {
  /* 台湾 */
  width: 1%;
  height: 6%;
  bottom: 11.2%;
  left: 48.9%;
}
</style>