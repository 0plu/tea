<script setup>
import { ref, onMounted, watch, nextTick } from 'vue';
import cha_bg from '../components/cha_bg.vue';
import cha_navigation from '../components/cha_navigation.vue';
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
// 响应式状态
const showContent = ref(true);
const currentIntroBg = ref('');
const canvasRefs = ref([]);

// 图片配置
const canvasImages = [
  'src/assets/zhizuo/1.png',
  'src/assets/zhizuo/2.png',
  'src/assets/zhizuo/3.png',
  'src/assets/zhizuo/4.png',
  'src/assets/zhizuo/5.png',
  'src/assets/zhizuo/6.png',
  'src/assets/zhizuo/7.png',
];
const introImages = Array.from({ length: 7 }, (_, i) =>
  `src/assets/zhizuo/s${i + 1}.png`
);

// 重置显示状态
const resetDisplay = () => {
  showContent.value = true;
  currentIntroBg.value = '';
};

// 初始化 Canvas 和绑定事件
const initCanvas = async (canvas, index) => {
  await nextTick(); // 等待 DOM 更新完成
  const ctx = canvas.getContext('2d');
  const img = new Image();

  img.crossOrigin = "Anonymous";
  img.src = canvasImages[index];

  img.onload = function () {
    canvas.width = img.width;
    canvas.height = img.height;
    ctx.drawImage(img, 0, 0);
  };

  // 移除旧的事件监听器（避免重复绑定）
  canvas.removeEventListener('click', handleCanvasClick);
  canvas.addEventListener('click', handleCanvasClick);

  // 点击事件处理函数
  function handleCanvasClick(event) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = img.width / rect.width;
    const scaleY = img.height / rect.height;
    const x = (event.clientX - rect.left) * scaleX;
    const y = (event.clientY - rect.top) * scaleY;
    const pixel = ctx.getImageData(x, y, 1, 1).data;
    if (pixel[3] > 0) {
      showContent.value = false;
      currentIntroBg.value = introImages[index];
    }
  }
};

// 监听 showContent 变化，重新初始化 Canvas
watch(showContent, (newVal) => {
  if (newVal) {
    nextTick(() => {
      canvasRefs.value.forEach((canvas, index) => {
        if (canvas) initCanvas(canvas, index);
      });
    });
  }
});

// 首次挂载时初始化
onMounted(() => {
  canvasRefs.value.forEach((canvas, index) => {
    if (canvas) initCanvas(canvas, index);
  });
});
</script>

<template>
  <cha_bg bgImage="src/assets/zhizuo/bg.png" @click="resetDisplay"></cha_bg>
  <cha_navigation currentPath="/know"></cha_navigation>
  <cha_sidebar :paths="paths" :currentIndex="3"></cha_sidebar>
  <!-- 循环渲染 7 个 Canvas -->
  <div class="text" v-if="showContent">
    一嗅一抿品茶香，中国的茶文化源远流长，在制作工艺上，也是举世闻名。自发现茶起，人们就在不断地探索茶叶的制作工艺，让自然的味道最大限度地保留。经过不断地探索和研究，茶的制作工艺有了很大的发展。一杯好茶需要经过萎凋、杀青、摇青、揉捻、烘焙、闷黄、渥堆七道工序才会唇齿留香，让人久久回味不停。
  </div>
  <template v-if="showContent">
    <canvas
      v-for="(_, index) in 7"
      :key="index"
      :ref="
        (el) => {
          if (el) canvasRefs[index] = el;
        }
      "
      :class="`hex-canvas hex-canvas_${index + 1}`"
    ></canvas>
  </template>
  <div
    class="intro"
    :style="{ backgroundImage: `url(${currentIntroBg})` }"
    v-show="!showContent"
  ></div>
</template>

<style scoped>
.text {
  font-size: 1.5vw;
  text-indent: 2em;
  font-family: 'STXinwei';
  line-height: 2.4;
  position: absolute;
  top: 14.4%;
  left: 13%;
  width: 75%;
  height: 18%;
  /* background-color: rgba(0, 0, 0, 0.5); */
  z-index: 2;
}
.hex-canvas {
  cursor: pointer;
  position: absolute;
  width: 15.7%;
  height: 31.5%;
  z-index: 2;
  transition: all 0.3s ease;
  /* 调整布局方式（按需修改） */
}
.hex-canvas:hover {
  transform: scale(1.1);
}

.hex-canvas_1 {
  top: 38%;
  left: 25.5%;
}
.hex-canvas_2 {
  top: 38%;
  left: 43%;
}
.hex-canvas_3 {
  top: 38%;
  left: 59.5%;
}
.hex-canvas_4 {
  top: 63.3%;
  left: 17.2%;
}
.hex-canvas_5 {
  top: 62.6%;
  left: 34.4%;
}
.hex-canvas_6 {
  top: 63%;
  left: 51.4%;
}
.hex-canvas_7 {
  top: 62.7%;
  left: 67.8%;
}

.intro {
  display: block;
  position: absolute;
  bottom: 4.3%;
  left: 11.2%;
  width: 78.7%;
  height: 71.4%;
  z-index: 2;
  background-image: url('src/assets/zhizuo/s1.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
}
</style>
