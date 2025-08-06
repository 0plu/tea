<script setup>
import cha_bg from '@/components/cha_bg.vue'
import { ref, onMounted, nextTick, computed, onUnmounted, watch } from 'vue'
import cha_navigation from '../components/cha_navigation.vue'

const videoRef = ref(null)
const showClick = ref(true)
const showVideo = ref(false)
const showTeaDesk = ref(true)
const showTitle = ref(false)
const showMochaTitle = ref(false)
const showTangzhanTitle = ref(false)
const showTiaogaoTitle = ref(false)
const showJifuTitle = ref(false)
const showChaBaixi = ref(false)
const showLuochaTitle = ref(false)
const isDrawing = ref(false)
const penPosition = ref({ x: -100, y: 0 })

const canvasRef = ref(null)
const ctx = ref(null)
const showPen = ref(false)
const showText = ref(true) // 新增控制文字显示
const bgImage = ref('src/assets/xicha/首页.png')

// 视频列表配置
const videoList = [
  '/src/assets/xicha/捣茶.mp4',
  '/src/assets/xicha/磨茶.mp4',
  '/src/assets/xicha/罗茶.mp4',
  '/src/assets/xicha/烫盏.mp4',
  '/src/assets/xicha/调膏.mp4',
  '/src/assets/xicha/击拂.mp4'
]
const currentVideoIndex = ref(0)
watch(showChaBaixi, (newVal) => {
  if (newVal) {
    nextTick(() => {
      // 确保DOM更新完成后初始化
      canvasRef.value.width = canvasRef.value.offsetWidth
      canvasRef.value.height = canvasRef.value.offsetHeight
      initCanvas()
    })
  }
})
// 通用视频加载方法
const loadVideo = () => {
  showClick.value = true
  nextTick(() => {
    if (videoRef.value) {
      videoRef.value.load()
      videoRef.value.currentTime = 0
    }
  })
}

const handleNext = () => {
  if (currentVideoIndex.value < videoList.length - 1) {
    currentVideoIndex.value++
    // 重置所有标题状态
    showTitle.value = false
    showMochaTitle.value = false
    showLuochaTitle.value = false
    showTangzhanTitle.value = false
    showTiaogaoTitle.value = false
    showJifuTitle.value = false
    loadVideo()
  } else if (currentVideoIndex.value === videoList.length - 1) {
    showChaBaixi.value = true // 显示画板
    showVideo.value = false
    showJifuTitle.value = false
  }
}

const handlePrev = () => {
  if (currentVideoIndex.value > 0) {
    currentVideoIndex.value--
    // 重置所有标题状态
    showTitle.value = false
    showMochaTitle.value = false
    showLuochaTitle.value = false
    showTangzhanTitle.value = false
    showTiaogaoTitle.value = false
    showJifuTitle.value = false
    loadVideo()
  }
}

onMounted(() => {
  if (videoRef.value) {
    videoRef.value.addEventListener('ended', () => {
      switch (currentVideoIndex.value) {
        case 0:
          showTitle.value = true
          break
        case 1:
          showMochaTitle.value = true
          break
        case 2:
          showLuochaTitle.value = true
          break
        case 3:
          showTangzhanTitle.value = true
          break
        case 4:
          showTiaogaoTitle.value = true
          break
        case 5: // 击拂视频结束时显示
          showJifuTitle.value = true
          break
      }
    })
  }
})
const handleTeaDeskClick = () => {
  bgImage.value = 'src/assets/xicha/background.png'
  showTeaDesk.value = false
  showVideo.value = true
  currentVideoIndex.value = 0
  // 重置所有状态
  showTitle.value = false
  showMochaTitle.value = false
  showLuochaTitle.value = false
  showTangzhanTitle.value = false
  showTiaogaoTitle.value = false
  showJifuTitle.value = false
  showChaBaixi.value = false // 新增重置
  loadVideo()
}

const handleClick = () => {
  if (!videoRef.value) return
  showClick.value = false
  videoRef.value.play().catch(error => {
    showClick.value = true
    console.error('播放失败:', error)
  })
}

// 更新按钮文字
const buttonText = computed(() => {
  const texts = [
    '点击捣碎',
    '点击研磨',
    '点击罗茶',
    '点击烫盏',
    '点击调膏',
    '点击击拂'
  ]
  return texts[currentVideoIndex.value] || '开始操作'
})



// 点击作画处理
const startDrawing = (e) => {
  if (!showPen.value) return
  isDrawing.value = true
  const rect = canvasRef.value.getBoundingClientRect()
  ctx.value.beginPath()
  ctx.value.moveTo(e.clientX - rect.left, e.clientY - rect.top)
}

const draw = (e) => {
  if (!isDrawing.value) return
  const rect = canvasRef.value.getBoundingClientRect()
  ctx.value.lineTo(e.clientX - rect.left, e.clientY - rect.top)
  ctx.value.stroke()
}

const endDrawing = () => {
  if (!ctx.value) return
  isDrawing.value = false
  ctx.value.closePath()
}
// 鼠标移动处理
const handleMouseMove = (e) => {
  if (showPen.value) {
    penPosition.value = { x: e.clientX, y: e.clientY }
  }
}
const handleWindowLeave = () => {
  showPen.value = false
  isDrawing.value = false
}
const activatePen = () => {
  showPen.value = true
  showText.value = false // 点击后隐藏文字
}
// 鼠标离开窗口处理
const handleMouseLeave = () => {
  isDrawing.value = false
}

// 初始化画板
const initCanvas = () => {
  if (!canvasRef.value) return

  ctx.value = canvasRef.value.getContext('2d', { willReadFrequently: true })

  // 设置抗锯齿
  ctx.value.imageSmoothingEnabled = true
  ctx.value.imageSmoothingQuality = 'high'

  // 设置画笔样式
  ctx.value.strokeStyle = '#9c9d78'
  ctx.value.lineWidth = 3
  ctx.value.lineCap = 'round'
  ctx.value.lineJoin = 'round'

  // 设置画布背景
  ctx.value.fillStyle = '#676c00'
  ctx.value.fillRect(0, 0, canvasRef.value.width, canvasRef.value.height)
}
onMounted(() => {
  window.addEventListener('mouseleave', handleWindowLeave)

  // 确保canvas尺寸正确
  nextTick(() => {
    if (canvasRef.value) {
      canvasRef.value.width = canvasRef.value.offsetWidth
      canvasRef.value.height = canvasRef.value.offsetHeight
    }
  })
})

onUnmounted(() => {
  window.removeEventListener('mouseleave', handleWindowLeave)
})
</script>

<template>
  <cha_bg :bgImage="bgImage"></cha_bg>
  <cha_navigation currentPath="/xicha"></cha_navigation>

  <div class="tea_desk" v-show="showTeaDesk" @click="handleTeaDeskClick"></div>

  <div class="video-container" v-show="showVideo">
    <video
      ref="videoRef"
      class="fullscreen-video"
      muted
      playsinline
      :src="videoList[currentVideoIndex]"
    >
      <source :src="videoList[currentVideoIndex]" type="video/mp4" />
    </video>
  </div>

  <div class="click" @click="handleClick" v-show="showClick && showVideo">
    {{ buttonText }}
  </div>

  <!-- 捣茶标题 -->
  <div class="daocha_title" v-show="showTitle">
    <div class="daocha_text">将茶饼捣碎便于后续研磨</div>
    <div class="daocha_next" @click="handleNext"></div>
  </div>

  <!-- 磨茶标题 -->
  <div class="mocha_title" v-show="showMochaTitle">
    <div class="mocha_text">将茶饼研磨成茶粉</div>
    <div class="mocha_pre" @click="handlePrev"></div>
    <div class="mocha_next" @click="handleNext"></div>
  </div>

  <div class="luocha_title" v-show="showLuochaTitle">
    <div class="luocha_text">将茶粉过筛获得细腻茶末</div>
    <div class="luocha_pre" @click="handlePrev"></div>
    <div class="luocha_next" @click="handleNext"></div>
  </div>

  <!-- 汤盏标题 -->
  <div class="tangzhan_title" v-show="showTangzhanTitle">
    <div class="tangzhan_text">提升茶盏温度、清洁茶盏</div>
    <div class="tangzhan_pre" @click="handlePrev"></div>
    <div class="tangzhan_next" @click="handleNext"></div>
  </div>

  <div class="tiaogao_title" v-show="showTiaogaoTitle">
    <div class="tiaogao_text">均匀混合茶末与茶水，将茶汤调至膏状</div>
    <div class="tiaogao_pre" @click="handlePrev"></div>
    <div class="tiaogao_next" @click="handleNext"></div>
  </div>

  <div class="jifu_title" v-show="showJifuTitle">
    <div class="jifu_text">快速搅拌茶汤，使茶汤产生丰富细腻的泡沫</div>
    <div class="jifu_pre" @click="handlePrev"></div>
    <div class="jifu_next" @click="handleNext"></div>
  </div>

  <div
    class="cha_baixi_container"
    @mousemove="handleMouseMove"
    v-if="showChaBaixi"
  >
    <div class="cha_baixi_example"></div>

    <!-- 修改为canvas画板 -->
    <div class="cha_baixi_hua">
      <canvas
        ref="canvasRef"
        @mousedown="startDrawing"
        @mousemove="draw"
        @mouseup="endDrawing"
        @mouseleave="endDrawing"
        class="huaban"
      ></canvas>
    </div>

    <div
      class="cha_baixi_pen"
      :style="{
        left: `${penPosition.x}px`,
        top: `${penPosition.y}px`,
        display: showPen ? 'block' : 'none',
      }"
    ></div>

    <div class="cha_baixi_title"></div>
    <div class="cha_baixi_text" @click="activatePen" v-show="showText">
      点击作画
    </div>
  </div>
</template>
<style scoped>
/* 移除所有display:none */
.tea_desk {
  cursor: pointer;
  position: absolute;
  bottom: 0%;
  right: 0%;
  width: 41.8%;
  height: 47.4%;
  background-image: url('@/assets/xicha/desk.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
  z-index: 2;
  transition: opacity 0.3s; /* 添加过渡效果 */
}

.video-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  z-index: 1; /* 调整层级在茶桌下方 */
}

.fullscreen-video {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  min-width: 100%;
  min-height: 100%;
  width: auto;
  height: auto;
  object-fit: fill;
}

.click {
  font-size: 1.5vw;
  cursor: pointer;
  position: absolute;
  top: 38%;
  left: 52%;
  font-family: 'STXinwei';
  z-index: 3;
  color: #cdb467;
  transition: all 0.3s;
  transform: scale(1);
}

.click:hover {
  transform: scale(1.1);
}

.daocha_title {
  position: absolute;
  top: 20.7%;
  left: 42.5%;
  width: 10.7%;
  height: 6.9%;
  z-index: 3;
  background-image: url('@/assets/xicha/捣茶.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
}

.daocha_text {
  position: absolute;
  top: 149%;
  left: -64%;
  font-size: 2.3vw;
  font-family: 'STXinwei';
  white-space: nowrap;
  color: #cdb467;
}
.daocha_next {
  cursor: pointer;
  position: absolute;
  top: 725%;
  left: 252%;
  width: 71%;
  height: 87%;
  background-image: url('@/assets/xicha/下一步.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
}

.mocha_title {
  position: absolute;
  top: 20.7%;
  left: 42.5%;
  width: 10.7%;
  height: 6.9%;
  z-index: 3;
  background-image: url('@/assets/xicha/磨茶.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
}
.mocha_text {
  position: absolute;
  top: 149%;
  left: -31.2%;
  font-size: 2.3vw;
  font-family: 'STXinwei';
  white-space: nowrap;
  color: #cdb467;
}
.mocha_pre {
  cursor: pointer;
  position: absolute;
  top: 725%;
  left: -202%;
  width: 71%;
  height: 87%;
  background-image: url('@/assets/xicha/上一步.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
}
.mocha_next {
  cursor: pointer;
  position: absolute;
  top: 725%;
  left: 252%;
  width: 71%;
  height: 87%;
  background-image: url('@/assets/xicha/下一步.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
}
.luocha_title {
  position: absolute;
  top: 20.7%;
  left: 42.5%;
  width: 10.7%;
  height: 6.9%;
  z-index: 3;
  background-image: url('@/assets/xicha/罗茶.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
}
.luocha_text {
  position: absolute;
  top: 149%;
  left: -56.2%;
  font-size: 2.3vw;
  font-family: 'STXinwei';
  white-space: nowrap;
  color: #cdb467;
}
.luocha_pre {
  cursor: pointer;
  position: absolute;
  top: 725%;
  left: -202%;
  width: 71%;
  height: 87%;
  background-image: url('@/assets/xicha/上一步.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
}
.luocha_next {
  cursor: pointer;
  position: absolute;
  top: 725%;
  left: 252%;
  width: 71%;
  height: 87%;
  background-image: url('@/assets/xicha/下一步.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
}
.tangzhan_title {
  position: absolute;
  top: 20.7%;
  left: 42.5%;
  width: 10.7%;
  height: 6.9%;
  z-index: 3;
  background-image: url('@/assets/xicha/烫盏.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
}
.tangzhan_text {
  position: absolute;
  top: 149%;
  left: -56.2%;
  font-size: 2.3vw;
  font-family: 'STXinwei';
  white-space: nowrap;
  color: #cdb467;
}
.tangzhan_pre {
  cursor: pointer;
  position: absolute;
  top: 725%;
  left: -202%;
  width: 71%;
  height: 87%;
  background-image: url('@/assets/xicha/上一步.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
}
.tangzhan_next {
  cursor: pointer;
  position: absolute;
  top: 725%;
  left: 252%;
  width: 71%;
  height: 87%;
  background-image: url('@/assets/xicha/下一步.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
}
.tiaogao_title {
  position: absolute;
  top: 20.7%;
  left: 42.5%;
  width: 10.7%;
  height: 6.9%;
  z-index: 3;
  background-image: url('@/assets/xicha/调膏.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
}
.tiaogao_text {
  position: absolute;
  top: 149%;
  left: -122.2%;
  font-size: 2.3vw;
  font-family: 'STXinwei';
  white-space: nowrap;
  color: #cdb467;
}
.tiaogao_pre {
  cursor: pointer;
  position: absolute;
  top: 725%;
  left: -202%;
  width: 71%;
  height: 87%;
  background-image: url('@/assets/xicha/上一步.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
}
.tiaogao_next {
  cursor: pointer;
  position: absolute;
  top: 725%;
  left: 252%;
  width: 71%;
  height: 87%;
  background-image: url('@/assets/xicha/下一步.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
}
.jifu_title {
  position: absolute;
  top: 20.7%;
  left: 42.5%;
  width: 10.7%;
  height: 6.9%;
  z-index: 3;
  background-image: url('@/assets/xicha/调膏.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
}
.jifu_text {
  position: absolute;
  top: 149%;
  left: -136.2%;
  font-size: 2.3vw;
  font-family: 'STXinwei';
  white-space: nowrap;
  color: #cdb467;
}
.jifu_pre {
  cursor: pointer;
  position: absolute;
  top: 725%;
  left: -202%;
  width: 71%;
  height: 87%;
  background-image: url('@/assets/xicha/上一步.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
}
.jifu_next {
  cursor: pointer;
  position: absolute;
  top: 725%;
  left: 252%;
  width: 71%;
  height: 87%;
  background-image: url('@/assets/xicha/下一步.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
}
.cha_baixi_container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 10;
}
.cha_baixi_example {
  position: absolute;
  width: 17.2%;
  height: 81%;
  top: 15.1%;
  left: 2.9%;
  background-image: url('@/assets/xicha/参考图.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
  z-index: 2;
}
.cha_baixi_hua {
  position: absolute;
  width: 26.1%;
  height: 46.3%;
  top: 29.5%;
  left: 37.2%;
  border-radius: 50%;
  background-image: url('@/assets/xicha/茶百戏1.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
  z-index: 2;
}
.cha_baixi_title {
  position: absolute;
  width: 9.2%;
  height: 6.2%;
  bottom: 13.5%;
  left: 45.5%;
  background-image: url('@/assets/xicha/茶百戏.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
  z-index: 2;
}
.cha_baixi_pen {
  position: fixed;
  width: 3%;
  height: 21.2%;
  background-image: url('@/assets/xicha/茶百戏3.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
  pointer-events: none;
  z-index: 4;
}
.cha_baixi_text {
  cursor: pointer;
  position: absolute;
  top: 61%;
  right: 19.2%;
  font-size: 2.3vw;
  font-family: 'STXinwei';
  white-space: nowrap;
  color: #cdb467;
  z-index: 2;
}
.huaban {
  position: absolute;
  width: 93.4%;
  height: 94.3%;
  top: 2.7%;
  left: 3.3%;
  border-radius: 50%;
  background: #676c00;
  z-index: 3;
}
</style>