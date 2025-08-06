<template>
  <div class="drawing-app">
    <!-- 工具栏 -->
    <div class="toolbar">
      <label>
        画笔颜色：
        <input type="color" v-model="drawColor" />
      </label>
      <label>
        笔触大小：
        <input type="range" v-model="lineWidth" min="1" max="50" />
      </label>
      <button @click="clearCanvas">清空画布</button>
      <button @click="toggleEraser">{{ isEraser ? '画笔' : '橡皮擦' }}</button>
    </div>

    <!-- 画布区域 -->
    <div class="canvas-container">
      <canvas
        ref="canvas"
        @mousedown="startDrawing"
        @mousemove="draw"
        @mouseup="stopDrawing"
        @mouseleave="stopDrawing"
      ></canvas>
    </div>
  </div>
</template>
  
  <script setup>
import { ref, onMounted } from 'vue';

// 画布和绘图上下文
const canvas = ref(null);
let ctx = null;

// 绘图状态
const isDrawing = ref(false);
const drawColor = ref('#000000'); // 默认画笔颜色
const lineWidth = ref(5); // 默认笔触大小
const isEraser = ref(false); // 是否使用橡皮擦

// 初始化画布
onMounted(() => {
  const canvasEl = canvas.value;
  ctx = canvasEl.getContext('2d');
  canvasEl.width = 400; // 画布宽度
  canvasEl.height = 400; // 画布高度

  // 设置画布背景色
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvasEl.width, canvasEl.height);

  // 裁剪画布为圆形
  ctx.beginPath();
  ctx.arc(canvasEl.width / 2, canvasEl.height / 2, canvasEl.width / 2, 0, Math.PI * 2);
  ctx.clip();
});

// 开始绘图
const startDrawing = (event) => {
  isDrawing.value = true;
  ctx.beginPath();
  ctx.moveTo(event.offsetX, event.offsetY);
  ctx.strokeStyle = isEraser.value ? '#ffffff' : drawColor.value; // 橡皮擦模式使用白色
  ctx.lineWidth = lineWidth.value;
};

// 绘图过程
const draw = (event) => {
  if (!isDrawing.value) return;
  ctx.lineTo(event.offsetX, event.offsetY);
  ctx.stroke();
};

// 停止绘图
const stopDrawing = () => {
  isDrawing.value = false;
  ctx.closePath();
};

// 清空画布
const clearCanvas = () => {
  ctx.clearRect(0, 0, canvas.value.width, canvas.value.height);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.value.width, canvas.value.height);

  // 重新裁剪为圆形
  ctx.beginPath();
  ctx.arc(canvas.value.width / 2, canvas.value.height / 2, canvas.value.width / 2, 0, Math.PI * 2);
  ctx.clip();
};

// 切换橡皮擦模式
const toggleEraser = () => {
  isEraser.value = !isEraser.value;
};
  </script>
  
  <style>
.drawing-app {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 20px;
}

.toolbar {
  display: flex;
  gap: 10px;
  margin-bottom: 10px;
}

.canvas-container {
  width: 400px;
  height: 400px;
  border-radius: 50%;
  overflow: hidden;
  border: 1px solid #000000;
}

canvas {
  display: block;
  background-color: #ffffff;
  cursor: crosshair;
}
</style>