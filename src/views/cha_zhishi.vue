<script setup>
import cha_bg from "@/components/cha_bg.vue";
import cha_navigation from '../components/cha_navigation.vue'
import { ref } from 'vue';
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'
import cha_lunbo from '../components/cha_lunbo.vue'
import cha_sidebar from '../components/cha_sidebar.vue'

const paths = [
  { icon: "src/assets/public/饮茶的层次.png", path: "/cengci" },
  { icon: "src/assets/public/茶道解释.png", path: "/jieshi" },
  { icon: "src/assets/public/茶文化知识.png", path: "/zhishi" },
]
// 状态控制
const currentBgImage = ref('src/assets/zhishi/bg.jpg');
const showMainPentagons = ref(true);
const showSubElements = ref(false);
const showChageContainer = ref(false);
const showQianZi = ref(false)
const showIntro = ref(false);
const activeIndex = ref(0)
const showChashuContainer = ref(false);
const showChashi = ref(false);
const showChahuaContainer = ref(false)
const chashuBgImage = ref('src/assets/zhishi/茶书1.png');
// 统一处理五边形点击
const handleWubianClick = (index) => {
  if (index === 1) {
    // 处理寻茶模式
    currentBgImage.value = 'src/assets/zhishi/寻茶1.jpg';
    showQianZi.value = true;
    showChashuContainer.value = false;
    showMainPentagons.value = false;
    showSubElements.value = true;
    showChageContainer.value = false;
    showChahuaContainer.value = false
    showChashi.value = false
  } else if (index === 2) {
    // 处理茶歌模式
    currentBgImage.value = 'src/assets/zhishi/bg1.jpg';
    showChageContainer.value = true;
    showChashuContainer.value = false;
    showQianZi.value = false;
    showSubElements.value = true;
    showChahuaContainer.value = false
    showChashi.value = false
  } else if (index === 3) {
    // 处理茶画模式
    currentBgImage.value = 'src/assets/zhishi/bg2.jpg';
    showChageContainer.value = false;
    showChashuContainer.value = false;
    showQianZi.value = false;
    showMainPentagons.value = false;
    showSubElements.value = true;
    showChahuaContainer.value = true
    showChashi.value = false
  } else if (index === 4) {
    // 新增茶书模式
    currentBgImage.value = 'src/assets/zhishi/bg3.jpg';
    showChashuContainer.value = true;
    showChageContainer.value = false;
    showQianZi.value = false;
    showMainPentagons.value = false;
    showSubElements.value = true;
    showChahuaContainer.value = false
    showChashi.value = false
  } else if (index === 5) {
    // 新增茶书模式
    currentBgImage.value = 'src/assets/zhishi/bg4.jpg';
    showChashuContainer.value = false;
    showChageContainer.value = false;
    showQianZi.value = false;
    showMainPentagons.value = false;
    showChahuaContainer.value = false
    showSubElements.value = true;
    showChashi.value = true
  }

};

// 修改后的返回按钮处理
const handleBackClick = () => {
  currentBgImage.value = 'src/assets/zhishi/bg.jpg';
  showMainPentagons.value = true;
  showSubElements.value = false;
  showChageContainer.value = false;
  showChashuContainer.value = false;
  showQianZi.value = false;
  showChashi.value = false;
};

// 签子点击处理保持不变
const handleQianziClick = (num) => {
  const targetImg = `src/assets/zhishi/寻茶${num}.jpg`;
  if (currentBgImage.value !== targetImg) {
    currentBgImage.value = targetImg;
  }
};

const toggleIntro = () => {
  showIntro.value = !showIntro.value;
};

const setActive = (index) => {
  activeIndex.value = index;
  // 新增背景图片切换逻辑
  switch (index) {
    case 0:
      chashuBgImage.value = 'src/assets/zhishi/茶书1.png';
      break;
    case 1:
      chashuBgImage.value = 'src/assets/zhishi/茶书2.png';
      break;
    case 2:
      chashuBgImage.value = 'src/assets/zhishi/茶书3.png';
      break;
  }
}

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
  <cha_bg :bgImage="currentBgImage"></cha_bg>
  <cha_navigation currentPath="/cengci"></cha_navigation>
  <cha_sidebar :paths="paths" :currentIndex="3"></cha_sidebar>

  <!-- 主五边形 -->
  <div
    v-for="(_, index) in 5"
    :key="index"
    :class="`wubianxing wubianxing_${index + 1}`"
    v-show="showMainPentagons"
    @click="handleWubianClick(index + 1)"
  ></div>
  <div
    class="daowubian"
    v-show="showMainPentagons"
    @click="handleWubianClick(1)"
  ></div>

  <!-- 子五边形 -->
  <div
    v-for="(_, index) in 5"
    :key="'sub' + index"
    :class="`xiaowubian xiaowubian_${index + 1}`"
    v-show="showSubElements"
    @click="handleWubianClick(index + 1)"
  ></div>
  <div
    class="daoxiaowubian"
    v-show="showSubElements"
    @click="handleBackClick"
  ></div>

  <!-- 签子 -->
  <div class="qianzi" v-show="showQianZi">
    <div class="qian_1" @click="handleQianziClick(1)"></div>
    <div class="qian_2" @click="handleQianziClick(2)"></div>
    <div class="qian_3" @click="handleQianziClick(3)"></div>
  </div>

  <div class="chage_container" v-show="showChageContainer">
    <div
      v-for="(_, index) in 3"
      :class="`cha_video cha_video_${index + 1}`"
      :key="index"
    >
      <video
        :src="`/src/assets/zhishi/茶歌${index + 1}.mp4`"
        class="video-element"
        controls
      ></video>
    </div>
    <div class="intro_btn" @click="toggleIntro"></div>
    <transition name="intro">
      <div class="intro" v-show="showIntro"></div>
    </transition>
  </div>

  <div class="chahua_container" v-show="showChahuaContainer">
    <div class="cha_hua"></div>
  </div>

  <div class="chashu_container" v-show="showChashuContainer">
    <div class="text">
      <div
        class="text_1"
        :style="{ backgroundColor: activeIndex === 0 ? '#b7c695' : '#ebf0e5' }"
        @click="setActive(0)"
      >
        蔡襄（宋）《茶录》
      </div>

      <div
        class="text_2"
        :style="{ backgroundColor: activeIndex === 1 ? '#b7c695' : '#ebf0e5' }"
        @click="setActive(1)"
      >
        陆羽（唐）《茶经》
      </div>

      <div
        class="text_3"
        :style="{ backgroundColor: activeIndex === 2 ? '#b7c695' : '#ebf0e5' }"
        @click="setActive(2)"
      >
        陆廷灿（清）《续茶经》
      </div>
    </div>
    <div
      class="chashu"
      :style="{ backgroundImage: `url(${chashuBgImage})` }"
    ></div>
  </div>

  <div class="chashi_container" v-if="showChashi">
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
            'active-slide':
              swiperInstance?.realIndex === (n - 1) % images.length,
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
  </div>
</template>


<style scoped>
.wubianxing {
  cursor: pointer;
  position: absolute;
  width: 11.6%;
  height: 20.3%;
  clip-path: polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%);
  z-index: 4;
}

.wubianxing_1 {
  bottom: 38.6%;
  left: 49.1%;
}
.wubianxing_2 {
  bottom: 25%;
  left: 59.1%;
}
.wubianxing_3 {
  bottom: 3.5%;
  left: 55.4%;
}
.wubianxing_4 {
  bottom: 3.5%;
  left: 43%;
}
.wubianxing_5 {
  bottom: 25%;
  left: 39.2%;
}
/* .daowubian {
  cursor: pointer;
  position: absolute;
  bottom: 17%;
  left: 49.4%;
  width: 11.2%;
  height: 20%;
  clip-path: polygon(50% 100%, 100% 62%, 82% 0%, 18% 0%, 0% 62%);
  z-index: 2;
} */
.xiaowubian {
  cursor: pointer;
  position: absolute;
  width: 6.6%;
  height: 11.6%;
  clip-path: polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%);
  /* background-color: #fff;   */
  z-index: 4;
}
.xiaowubian_1 {
  bottom: 30.1%;
  left: 6.8%;
}
.xiaowubian_2 {
  bottom: 22.5%;
  left: 12.4%;
}
.xiaowubian_3 {
  bottom: 10.1%;
  left: 10.4%;
}
.xiaowubian_4 {
  bottom: 10.1%;
  left: 3.3%;
}
.xiaowubian_5 {
  bottom: 22.5%;
  left: 1.1%;
}

.daoxiaowubian {
  cursor: pointer;
  position: absolute;
  bottom: 17.9%;
  left: 7%;
  width: 6.2%;
  height: 11.3%;
  clip-path: polygon(
    50% 100%,
    /* 底部中心点 */ 100% 62%,
    /* 右下角 */ 82% 0%,
    /* 右上角 */ 18% 0%,
    /* 左上角 */ 0% 62% /* 左下角 */
  );
  /* background-color: #fff; */
  z-index: 4;
}
.qianzi {
  position: absolute;
  bottom: 51.5%;
  right: 2.4%;
  width: 9.2%;
  height: 11.3%;
  z-index: 3;
  background-image: url(src/assets/zhishi/签子.png);
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
}
.qian_1 {
  cursor: pointer;
  position: absolute;
  top: 19%;
  left: 4%;
  width: 27%;
  height: 81%;
}
.qian_2 {
  cursor: pointer;
  position: absolute;
  top: 19%;
  left: 36.1%;
  width: 27%;
  height: 81%;
}
.qian_3 {
  cursor: pointer;
  position: absolute;
  top: 19%;
  left: 70%;
  width: 27%;
  height: 81%;
}
.chage_container {
  position: fixed;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  z-index: 3;
  /* background-image: url(src/assets/zhishi/茶歌背景.jpg);
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center; */
}
.cha_video {
  position: absolute;
  width: 21.2%;
  height: 22.4%;
}
.cha_video_1 {
  bottom: 7.8%;
  right: 51.2%;
}
.cha_video_2 {
  bottom: 7.8%;
  right: 26.2%;
}
.cha_video_3 {
  bottom: 7.8%;
  right: 2.2%;
}
.video-element {
  width: 100%; /* 宽度填充父容器 */
  height: 100%;
  object-fit: fill;
}
.intro_btn {
  cursor: pointer;
  position: absolute;
  width: 11.5%;
  height: 3.3%;
  top: 41.3%;
  right: 6%;
}
.intro {
  position: absolute;
  width: 22%;
  height: 45%;
  top: 11.2%;
  right: 1.4%;
  background-image: url(src/assets/zhishi/茶歌介绍.png);
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
}
.intro-enter-active,
.intro-leave-active {
  transition: all 0.5s ease;
  transform-origin: right top;
}

.intro-enter-from,
.intro-leave-to {
  opacity: 0;
  transform: scale(0.8) translateY(-20px);
}

.intro-enter-to,
.intro-leave-from {
  opacity: 1;
  transform: scale(1) translateY(0);
}
.chahua_container {
  position: fixed;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  z-index: 3;
}

.cha_hua {
  position: absolute;
  bottom: 17.4%;
  right: 4.2%;
  width: 66%;
  height: 37.7%;
  background-image: url(src/assets/zhishi/画.png);
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
}

.chashu_container {
  position: fixed;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  z-index: 3;
}
.text {
  box-sizing: border-box;
  display: flex;
  position: absolute;
  bottom: 7.4%;
  right: 9.3%;
  width: 52%;
  height: 5.1%;
  background-color: rgba(0, 0, 0, 0.5);
  border: 2px solid #c19e5b;
}
.text > div {
  flex: 1; /* 关键属性 */
  min-width: 0; /* 防止内容溢出 */
  box-sizing: border-box; /* 包含padding和border */
  display: flex; /* 启用flex布局 */
  justify-content: center; /* 水平居中 */
  align-items: center; /* 垂直居中 */
  font-family: 'STXinwei';
  font-size: 1.5vw;
  color: #9b6b2c;
  position: relative; /* 为伪元素定位做准备 */
  cursor: pointer;
  transition: background-color 0.3s ease; /* 添加过渡动画 */
}

/* 为中间的文本添加左右边框 */
.text_2::before,
.text_2::after {
  content: '';
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  height: 100%; /* 调整边框高度 */
  width: 1px;
  background-color: #c19e5b;
}

.text_2::before {
  left: 0;
}

.text_2::after {
  right: 0;
}
.chashu {
  position: absolute;
  bottom: 16.2%;
  right: 6.2%;
  width: 61.7%;
  height: 38.2%;
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
}
.chashi_container {
  position: fixed;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  z-index: 3;
}
#container {
  width: 54%;
  height: 14%;
  position: absolute;
  top: 36%;
  right: 10%;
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
  width: 67%;
  height: 43%;
  position: absolute;
  bottom: 5%;
  right: 3%;
  z-index: 2;
}
</style>