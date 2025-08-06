<script setup>
import { ref, onMounted, nextTick, reactive } from 'vue'
import { gsap, } from 'gsap'
import cha_bg from '../components/cha_bg.vue'
import cha_navigation from '../components/cha_navigation.vue'
import cha_sidebar from '../components/cha_sidebar.vue'

const paths = [
  { icon: "src/assets/public/中国名茶.png", path: "/famous" },
  { icon: "src/assets/public/中国茶文化传播.png", path: "/culture" },
]

const imageUrls = [
  new URL('@/assets/culture/quan1.png', import.meta.url).href,
  new URL('@/assets/culture/quan2.png', import.meta.url).href,
  new URL('@/assets/culture/quan3.png', import.meta.url).href,
]

const activeIndex = ref(-1)
const quanElements = ref([])
// 改用 reactive 对象
const contentContainers = reactive({
  qudao: null,
  shijian: null,
  tujing: null
})

// 统一动画参数
const animationConfig = {
  show: {
    x: "15.3vw",
    y: "28.9vh",
    scale: 1,
    opacity: 1,
    width: "69vw",     // 显式定义尺寸
    height: "62.1vh",    // 保持比例
    duration: 0.8,
    ease: "back.out(1.2)"
  },
  hide: {
    x: "90vw",
    y: "44.5vh",
    scale: 0,
    opacity: 0,
    duration: 0.5,
    ease: "power2.in"
  },
  initial: {
    x: "90vw",
    y: "44.5vh",
    scale: 0,
    opacity: 0
  }
}

// 新增响应式控制变量
const showTujingLuxian = ref(false)
const showTujingShou = ref(false)
const tujingLuxianRef = ref(null)
const tujingShouRef = ref(null)
// 修改点击处理函数
const handleQuanClick = (index) => {
  if (index === 2) {
    if (activeIndex.value === 2) {
      const prevActive = activeIndex.value
      activeIndex.value = index
      animateQuan(prevActive, index)
      return
    }

    const prevActive = activeIndex.value
    activeIndex.value = index

    const tl = gsap.timeline()

    // 第一步：重置状态
    tl.call(() => {
      showTujingLuxian.value = true
      showTujingShou.value = false
      nextTick(() => {
        // 正确设置初始状态（缩放从0开始）
        gsap.set(tujingLuxianRef.value, {
          scale: 1,
          opacity: 0,
          display: "block"
        })
      })
    })

    // 第二步：执行常规动画
    tl.add(animateQuan(prevActive, index))
    tl.add(() => hideAllContent(), "+=0.1")

    // 第三步：淡入路线图
    tl.to(tujingLuxianRef.value, {
      scale: 1,
      opacity: 1,
      duration: 1,
      ease: "power2.out"
    }, "<")

    // 第四步：3秒后直接显示手指提示
    tl.call(() => {
      showTujingShou.value = true
      nextTick(() => {
        gsap.set(tujingShouRef.value, {
          opacity: 1,
          scale: 1,
          display: "block"
        })
      })
    }, {}, "+=0.5") // 3秒延迟
    return

  }
  const prevActive = activeIndex.value
  activeIndex.value = index
  animateQuan(prevActive, index)
  toggleContent(index)
}
// 新增路线图点击处理
const handleLuxianClick = () => {
  toggleContent(2) // 显示tujing内容容器
  activeIndex.value = 2 // 保持状态一致
}
const handleBgClick = () => {
  resetAllQuan()
  activeIndex.value = -1
  hideAllContent()
  showTujingLuxian.value = false
  showTujingShou.value = false
}

// 修改后的 toggleContent 方法
const toggleContent = (index) => {
  // 根据索引获取对应的容器键名
  const contentKeys = ['qudao', 'shijian', 'tujing']
  const currentKey = contentKeys[index]

  // 安全获取容器引用
  const currentContent = contentContainers[currentKey]

  // 隐藏所有容器
  hideAllContent()

  // 显示当前容器
  if (currentContent) {
    gsap.to(currentContent, animationConfig.show)
  }
}


// 修改后的 hideAllContent 方法
const hideAllContent = () => {
  // 直接遍历对象值
  Object.values(contentContainers).forEach(container => {
    if (container) {
      gsap.to(container, animationConfig.hide)
    }
  })
}

const animateQuan = (prevIndex, newIndex) => {
  const timeline = gsap.timeline()

  if (prevIndex !== -1) {
    timeline.to(quanElements.value[prevIndex], {
      scaleX: 1,
      scaleY: 1,
      duration: 0.3,
      ease: 'power2.out'
    })
  }

  timeline.to(quanElements.value[newIndex], {
    scaleX: 1.25,
    scaleY: 1.25,
    duration: 0.4,
    ease: 'back.out(1.2)'
  }, '<0.1')
}

const resetAllQuan = () => {
  gsap.to(quanElements.value, {
    scaleX: 1,
    scaleY: 1,
    duration: 0.3,
    ease: 'power2.out',
    stagger: 0.05
  })
}

onMounted(() => {
  nextTick(() => {
    // 初始化动画设置
    gsap.set(contentContainers.qudao, {
      transformOrigin: '100% 50%',
      ...animationConfig.initial
    })
    gsap.set(contentContainers.shijian, {
      transformOrigin: '100% 50%',
      ...animationConfig.initial
    })
    gsap.set(contentContainers.tujing, {
      transformOrigin: '100% 50%',
      ...animationConfig.initial
    })
  })
})

const currentImageIndex = ref(0) // 始终显示有效索引
const imageElements = ref([])
const images = [
  new URL('@/assets/culture/shijian_0.png', import.meta.url).href,
  new URL('@/assets/culture/shijian_1.png', import.meta.url).href,
  new URL('@/assets/culture/shijian_2.png', import.meta.url).href,
  new URL('@/assets/culture/shijian_3.png', import.meta.url).href,
  new URL('@/assets/culture/shijian_4.png', import.meta.url).href
]

const handleClick = (index) => {
  if (currentImageIndex.value === index) return

  // 直接切换图片
  imageElements.value[currentImageIndex.value].style.opacity = 0
  currentImageIndex.value = index
  imageElements.value[index].style.opacity = 1
}

onMounted(() => {
  // 初始化显示第一张
  if (imageElements.value[0]) {
    imageElements.value[0].style.opacity = 1
  }
})
</script>

<template>
  <cha_bg bgImage="src/assets/culture/背景2.png" @click="handleBgClick" />
  <cha_navigation currentPath="/famous"></cha_navigation>
  <cha_sidebar :paths="paths" :currentIndex="2"></cha_sidebar>
  <div class="quan_container">
    <div
      class="culture_quan_container"
      v-for="(_, index) in 3"
      :key="index"
      ref="quanElements"
    >
      <div class="culture_quan" @click.stop="handleQuanClick(index)">
        <img :src="imageUrls[index]" class="image" />
      </div>
    </div>
  </div>

  <div
    class="tujing_luxian"
    ref="tujingLuxianRef"
    v-show="showTujingLuxian"
    @click.stop="handleLuxianClick"
    style="display: none"
  ></div>

  <div
    class="tujing_shou"
    ref="tujingShouRef"
    v-show="showTujingShou"
    style="opacity: 0"
  ></div>

  <!-- 修改 ref 绑定方式 -->
  <div
    class="content_container"
    :ref="(el) => (contentContainers.qudao = el)"
    @click.stop.prevent
    @mousedown.stop
    @touchstart.stop
  >
    <img src="@/assets/culture/渠道.png" class="content_image" />
  </div>
  <div
    class="content_container"
    :ref="(el) => (contentContainers.shijian = el)"
    @click.stop.prevent
  >
    <div class="image-container">
      <img
        v-for="(img, index) in images"
        :key="index"
        :src="img"
        class="content_image"
        :ref="(el) => (imageElements[index] = el)"
        :style="{ zIndex: currentImageIndex === index ? 2 : 1 }"
      />
    </div>
    <div class="circle circle-1" @click.stop="handleClick(1)"></div>
    <div class="circle circle-2" @click.stop="handleClick(2)"></div>
    <div class="circle circle-3" @click.stop="handleClick(3)"></div>
    <div class="circle circle-4" @click.stop="handleClick(4)"></div>
  </div>
  <div
    class="content_container"
    :ref="(el) => (contentContainers.tujing = el)"
    @click.stop.prevent
    @mousedown.stop
    @touchstart.stop
  >
    <img src="@/assets/culture/tujing.png" class="content_image" />
    <div class="highlight highlight_1"></div>
    <div class="highlight highlight_2"></div>
    <div class="highlight highlight_3"></div>
    <div class="highlight highlight_4"></div>
  </div>
</template>

<style scoped>
/* 修改后的样式 */
.quan_container {
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  width: 9%;
  height: 45%;
  position: absolute;
  bottom: 6%;
  left: 5%;
  pointer-events: none;
  overflow: hidden;
  z-index: 2;
}

.culture_quan_container {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 30%;
  overflow: hidden;
}

.culture_quan {
  width: 80%;
  height: 80%;
  transform-origin: right center;
  pointer-events: auto;
  isolation: isolate;
}
.tujing_luxian {
  cursor: pointer;
  position: absolute;
  top: 29.9%;
  left: 35.7%;
  width: 30%;
  height: 22.3%;
  background-image: url('@/assets/culture/spread.png');
  background-size: 100% 100%; /* 图片缩放填充整个容器 */
  background-repeat: no-repeat; /* 禁止重复 */
  background-position: center; /* 居中显示（可选） */
  z-index: 3;
  transition: none !important;
}
.tujing_shou {
  position: absolute;
  top: 42.7%;
  left: 48.2%;
  width: 13%;
  height: 21.3%;
  background-image: url('@/assets/culture/click.gif');
  background-size: 100% 100%; /* 图片缩放填充整个容器 */
  background-repeat: no-repeat; /* 禁止重复 */
  background-position: center; /* 居中显示（可选） */
  z-index: 2;
  pointer-events: none;
}
.tujing_luxian,
.tujing_shou {
  transition: transform 0.3s, opacity 0.3s;
  transform-origin: center;
}
.image {
  cursor: pointer;
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform 0.3s ease;
}

.content_container {
  pointer-events: none;
  position: fixed;
  width: 69vw; /* 与图片同宽 */
  height: 62.1vh; /* 高度自适应 */
  transform-origin: center;
  pointer-events: none;
  z-index: 3;
}
.content_container > * {
  pointer-events: auto; /* 子元素恢复响应 */
}
.image-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  backface-visibility: hidden; /* 优化动画性能 */
}

.content_image {
  position: absolute;
  top: 0;
  left: 0;
  width: 69vw;
  height: 62.1vh;
  max-width: 100%;
  opacity: 0;
  position: absolute;
  transition: none !important;
}
.current {
  z-index: 2;
  opacity: 1;
}
.content_image:first-child {
  opacity: 1;
}
.next {
  z-index: 1;
  opacity: 0;
}
.circle {
  pointer-events: auto;
  cursor: pointer;
  position: absolute;
  width: 3.6%;
  height: 6.3%;
  /* background: rgba(255, 0, 0, 0.3); */
  border-radius: 50%;
  cursor: pointer;
  z-index: 4;
}
/* 示例：第一个圆圈的定位（根据实际坐标调整百分比） */
.circle-1 {
  left: 20.6%;
  top: 58.8%;
}
.circle-2 {
  left: 11.9%;
  top: 52.1%;
}
.circle-3 {
  left: 19.4%;
  top: 42.9%;
}
.circle-4 {
  left: 15.6%;
  top: 29.3%;
}

.highlight {
  pointer-events: auto;
  cursor: pointer;
  position: absolute;
  width: 4.4%;
  height: 4.1%;

  background: rgba(0, 0, 0, 0.3);
  cursor: pointer;
  z-index: 4;
}
.highlight_1 {
  top: 22.3%;
  left: 32.3%;
}
.highlight_2 {
  left: 29.8%;
  top: 35.2%;
}
.highlight_3 {
  left: 6.9%;
  top: 54.4%;
}
.highlight_4 {
  left: 16.2%;
  top: 67.2%;
}
</style>
