<!-- <template>
  <VChart class="chart" :option="option" :autoresize="true" />
</template>

<script setup>
import { ref } from 'vue';
import { use } from 'echarts/core';
import { CanvasRenderer } from 'echarts/renderers';
import { SunburstChart } from 'echarts/charts';
import { TitleComponent } from 'echarts/components';
import VChart from 'vue-echarts';

use([CanvasRenderer, SunburstChart, TitleComponent]);

// 颜色配置
const colors = ['#c3e571', '#a8bc78', '#7e8f57', '#b7c695'];

// 数据结构
const data = ref([
  {
    name: "历史发展",
    itemStyle: { color: colors[0] },
    children: [
      { name: "唐", value: 25, itemStyle: { color: colors[0] } },
      { name: "宋", value: 25, itemStyle: { color: colors[0] } },
      { name: "明", value: 25, itemStyle: { color: colors[0] } },
      { name: "清", value: 25, itemStyle: { color: colors[0] } }
    ]
  },
  {
    name: "表现形式",
    itemStyle: { color: colors[1] },
    children: [
      { name: "煎茶", value: 33.33, itemStyle: { color: colors[1] } },
      { name: "斗茶", value: 33.33, itemStyle: { color: colors[1] } },
      { name: "功夫茶", value: 33.33, itemStyle: { color: colors[1] } }
    ]
  },
  {
    name: "四大精髓",
    itemStyle: { color: colors[2] },
    children: [
      { name: "和", value: 25, itemStyle: { color: colors[2] } },
      { name: "静", value: 25, itemStyle: { color: colors[2] } },
      { name: "怡", value: 25, itemStyle: { color: colors[2] } },
      { name: "真", value: 25, itemStyle: { color: colors[2] } }
    ]
  },
  {
    name: "代表人物",
    itemStyle: { color: colors[3] },
    children: [
      { name: "陆羽", value: 50, itemStyle: { color: colors[3] } },
      { name: "卢仝", value: 50, itemStyle: { color: colors[3] } }
    ]
  }
]);

// 图表配置
const option = ref({
  title: { text: '中国茶文化知识图谱', left: 'center' },
  tooltip: { show: false },
  series: {
    type: 'sunburst',
    data: data.value,
    radius: [0, '100%'],
    label: {
      show: true,
      fontSize: 14,
      color: '#333'
    },
    itemStyle: {
      borderWidth: 1,
      borderColor: '#fff'
    },
    emphasis: { disabled: true },
    nodeClick: false,
    levels: [
      { // 第一层级 - 父分类
        r0: '0%',
        r: '20%',
        label: {
          show: true,
          position: 'inside', // 位置在扇形内部
          fontSize: 16,
          fontWeight: 'bold',
          color: '#333',
          rotate: 'tangential', // 沿切线方向旋转
          align: 'center',
          verticalAlign: 'middle',
          padding: [0, 5]
        },
        itemStyle: {
          borderWidth: 3
        }
      },
      { // 第二层级 - 子分类
        r0: '20%',
        r: '100%',
        label: {
          position: 'inside',
          align: 'center',
          verticalAlign: 'middle',
          rotate: 0
        },
        itemStyle: {
          borderWidth: 2
        }
      }
    ]
  }
});
</script>

<style scoped>
.chart {
  width: 100%;
  height: 400px;
}
</style> -->

<!-- <script setup>
import cha_sidebar from "../components/cha_sidebar.vue"
import cha_bg from "../components/cha_bg.vue"
</script>

<template>
  <cha_bg bgImage="src/assets/know/35.jpg"></cha_bg>
  <cha_sidebar></cha_sidebar>
  <div></div>
</template>

<style scoped>
</style> -->
<template>
  <div class="container">
    <div class="timeline-container">
      <!-- 背景时间轴 -->
      <div class="timeline-background"></div>

      <!-- 动态进度条 -->
      <div class="timeline-progress" :style="{ width: progressWidth }"></div>

      <!-- 时间节点 -->
      <div
        v-for="(step, index) in steps"
        :key="index"
        class="timeline-step"
        :style="{ left: `${index * 33.33}%` }"
        @click="setActiveStep(index)"
      >
        <div
          class="step-indicator"
          :class="{ active: index <= activeStep }"
        ></div>
        <div class="step-label">{{ step.label }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const steps = [
  { label: 'Step 1' },
  { label: 'Step 2' },
  { label: 'Step 3' },
  { label: 'Step 4' }
]

const activeStep = ref(0)

const progressWidth = computed(() => {
  return `${activeStep.value * 33.33}%`
})

const setActiveStep = (index) => {
  activeStep.value = index
}
</script>

<style scoped>
.container {
  padding: 50px 20px;
}

.timeline-container {
  position: relative;
  height: 100px;
  max-width: 800px;
  margin: 0 auto;
}

.timeline-background {
  position: absolute;
  top: 24px;
  left: 0;
  right: 0;
  height: 8px;
  background-color: #6d4c41; /* 褐色 */
  border-radius: 4px;
}

.timeline-progress {
  position: absolute;
  top: 24px;
  left: 0;
  height: 8px;
  background: linear-gradient(45deg, #4caf50, #81c784, #4caf50);
  border-radius: 4px;
  transition: width 0.5s ease;
  background-size: 200% 100%;
  animation: flow 2s linear infinite;
}

.timeline-step {
  position: absolute;
  transform: translateX(-50%);
  cursor: pointer;
  text-align: center;
}

.step-indicator {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #6d4c41;
  margin: 0 auto 8px;
  transition: background 0.3s ease;
}

.step-indicator.active {
  background: #4caf50; /* 绿色 */
  box-shadow: 0 0 0 4px rgba(76, 175, 80, 0.2);
}

.step-label {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  white-space: nowrap;
  color: #666;
}

@keyframes flow {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
</style>