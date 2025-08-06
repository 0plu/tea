<script setup>
import cha_navigation from '../components/cha_navigation.vue'
import cha_bg from '../components/cha_bg.vue';
import { ref, computed } from 'vue';

// 响应式状态
const showQipao = ref(false)
const currentBg = ref('pincha.png')
const showVideo = ref(false)
const showBofang = ref(true)
const showFanhui = ref(false)
const videoRef = ref(null)
const currentBg1 = ref('xuancha111.png')
const showVideo1 = ref(false)
const showBofang1 = ref(true)
const showFanhui1 = ref(false)
const videoRef1 = ref(null)
const qipaoStates = ref([
  ref(false), // qipao_1 (index 0)
  ref(false), // qipao_2 (index 1)
  ref(false), // qipao_3 (index 2)
  ref(false), // qipao_4 (index 3)
  ref(false)  // qipao_5 (index 4)
])
const handleDotClick = (index) => {
  const currentState = qipaoStates.value[index]
  const wasActive = currentState.value

  // 关闭所有气泡（如果是点击不同dot）
  if (!wasActive) {
    qipaoStates.value.forEach((state, i) => {
      if (i !== index) state.value = false
    })
  }

  // 切换当前气泡状态
  currentState.value = !wasActive

  // 特殊处理逻辑
  switch (index) {
    case 1: // qipao_2
      if (currentState.value) currentIndex.value = 0
      else currentIndex.value = 0 // 关闭时重置
      break
    case 3: // qipao_4
      if (!currentState.value) {
        showVideo.value = false
        currentBg.value = 'pincha.png'
      }
      break
    case 0: // qipao_1
      if (!currentState.value) {
        showVideo1.value = false
        currentBg1.value = 'xuancha111.png'
      }
      break
  }
}

// 处理播放按钮点击
const handlePlay = () => {
  currentBg.value = 'pinchashipbeij.png'
  showVideo.value = true
  showBofang.value = false
  showFanhui.value = true
}
const handlePlay1 = () => {
  currentBg1.value = 'xuanchashipin.png' // 假设这是新背景图
  showVideo1.value = true
  showBofang1.value = false
  showFanhui1.value = true
}
// 处理返回按钮点击
const handleReturn = () => {
  if (videoRef.value && !videoRef.value.paused) {
    videoRef.value.pause()
  }
  showVideo.value = false
  currentBg.value = 'pincha.png'
  showBofang.value = true
  showFanhui.value = false
}
const handleReturn1 = () => {
  if (videoRef1.value && !videoRef1.value.paused) {
    videoRef1.value.pause()
  }
  showVideo1.value = false
  currentBg1.value = 'xuancha111.png'
  showBofang1.value = true
  showFanhui1.value = false
}
const hoverStates = ref([false, false, false, false, false])

const handleMouseEnter = (index) => {
  hoverStates.value[index] = true
}

const handleMouseLeave = (index) => {
  hoverStates.value[index] = false
}

const currentIndex = ref(0) // 初始索引设为0对应23.png
const imageList = ref([
  '23.png',
  '24.png',
  '25.png',
  '26.png',
  '27.png' // 确保图片顺序正确
])

// 处理qipao_2播放按钮点击
const handlePlay2 = () => {
  currentIndex.value = (currentIndex.value + 1) % 5
}


</script>

<template>
  <cha_bg bgImage="src/assets/paocha/bg.jpg"></cha_bg>
  <cha_navigation currentPath="/paocha"></cha_navigation>

  <!-- 光点 -->
  <div
    v-for="(_, index) in 5"
    :key="index"
    :class="`dot dot_${index + 1}`"
    @click="handleDotClick(index)"
    @mouseover="handleMouseEnter(index)"
    @mouseleave="handleMouseLeave(index)"
  ></div>

  <div
    v-for="(text, index) in ['选茶', '选水', '选器', '品茶', '泡茶']"
    :key="'text-' + index"
    :class="`text_${index + 1}`"
    :style="{ opacity: hoverStates[index] || showQipao ? 1 : 0 }"
    @click="handleDotClick(index)"
    @mouseover="handleMouseEnter(index)"
    @mouseleave="handleMouseLeave(index)"
  >
    {{ text }}
  </div>

  <!-- 气泡对话框 -->
  <div
    class="qipao qipao_1"
    :style="{ backgroundImage: `url(src/assets/paocha/${currentBg1})` }"
    v-show="qipaoStates[0].value"
  >
    <div class="bofang_1" v-show="showBofang1" @click="handlePlay1"></div>

    <div class="video_container" v-show="showVideo1">
      <video
        ref="videoRef1"
        src="/src/assets/paocha/shipin111.mp4"
        controls
      ></video>
    </div>

    <div class="fanhui_1" v-show="showFanhui1" @click="handleReturn1"></div>
  </div>
  <div
    class="qipao qipao_2"
    :style="{
      backgroundImage: `url(src/assets/paocha/${imageList[currentIndex]})`,
    }"
    v-show="qipaoStates[1].value"
  >
    <div class="bofang_2" @click="handlePlay2"></div>
  </div>
  <div class="qipao qipao_3" v-show="qipaoStates[2].value"></div>
  <div
    class="qipao qipao_4"
    :style="{ backgroundImage: `url(src/assets/paocha/${currentBg})` }"
    v-show="qipaoStates[3].value"
  >
    <div class="bofang_4" v-show="showBofang" @click="handlePlay"></div>

    <div class="video_container" v-show="showVideo">
      <video
        ref="videoRef"
        src="/src/assets/paocha/pinchaship.mp4"
        controls
      ></video>
    </div>

    <div class="fanhui_4" v-show="showFanhui" @click="handleReturn"></div>
  </div>
  <div class="qipao qipao_5" v-show="qipaoStates[4].value"></div>
</template>

<style scoped>
.dot {
  cursor: pointer;
  position: absolute;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background-color: #fff;
  z-index: 2;
}
.dot_1 {
  left: 34%;
  top: 74%;
}
.dot_2 {
  left: 19%;
  top: 26%;
}
.dot_3 {
  left: 43%;
  bottom: 3.6%;
}
.dot_4 {
  right: 19%;
  top: 54%;
}
.dot_5 {
  right: 9%;
  bottom: 26%;
}
.qipao {
  position: absolute;
  width: 42%;
  height: 42%;
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
  z-index: 3;
}
.qipao_1 {
  left: 33%;
  top: 28%;
  background-image: url('../assets/paocha/xuanchashipin.png');
}
.qipao_2 {
  right: 33%;
  top: 18%;
  transition: background-image 0.5s ease-in-out;
}
.qipao_3 {
  right: 28%;
  top: 37%;
  background-image: url(@/assets/paocha/14.png);
}
.qipao_4 {
  right: 23%;
  top: 37%;
  background-image: url(@/assets/paocha/pincha.png);
}
.qipao_5 {
  right: 15%;
  top: 37%;
  background-image: url(@/assets/paocha/bolibei.png);
}
.bofang_1 {
  cursor: pointer;
  position: absolute;
  right: 12.9%;
  bottom: 7.7%;
  width: 5.3%;
  height: 9.5%;
  border-radius: 50%;
}
.bofang_2 {
  cursor: pointer;
  position: absolute;
  right: 15.5%;
  top: 32%;
  width: 4.4%;
  height: 8.3%;
  border-radius: 50%;
}
.bofang_4 {
  cursor: pointer;
  position: absolute;
  right: 12.7%;
  bottom: 7.3%;
  width: 5.3%;
  height: 9.5%;
  border-radius: 50%;
}
.fanhui_1 {
  cursor: pointer;
  position: absolute;
  left: 11.9%;
  bottom: 6.4%;
  width: 5.3%;
  height: 9.5%;
  border-radius: 50%;
}
.fanhui_4 {
  cursor: pointer;
  position: absolute;
  left: 11.4%;
  bottom: 9.3%;
  width: 5.3%;
  height: 9.5%;
  border-radius: 50%;
}
.video_container {
  position: absolute;
  top: 24%;
  left: 20%;
  width: 64%;
  height: 61%;
}
.video_container video {
  width: 100%; /* 宽度填充父容器 */
  height: 100%;
  object-fit: fill;
}
.text_1,
.text_2,
.text_3,
.text_4,
.text_5 {
  cursor: pointer;
  opacity: 0;
  position: absolute;
  font-family: 'STXinwei';
  font-size: 1.5vw;
  z-index: 2;
  text-shadow: -1px -1px 0 #fff, 0 -1px 0 #fff, 1px -1px 0 #fff, -1px 0 0 #fff,
    1px 0 0 #fff, -1px 1px 0 #fff, 0 1px 0 #fff, 1px 1px 0 #fff;
  transition: all 0.3s;
}
.text_1 {
  top: 71%;
  left: 33%;
}
.text_2 {
  top: 22.3%;
  left: 18%;
}
.text_3 {
  bottom: 8%;
  left: 42.1%;
}
.text_4 {
  top: 51%;
  left: 77.1%;
}
.text_5 {
  bottom: 28%;
  right: 8.3%;
}
</style>    