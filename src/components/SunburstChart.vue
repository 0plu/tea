<template>
  <div class="parent-container">
    <div class="chart-container">
      <div ref="chartRef" class="sunburst-chart"></div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'

const chartRef = ref(null)
let chart = null

// 颜色配置
const colors = [
  '#c3e571', // 历史发展
  '#a8bc78', // 表现形式
  '#7e8f57', // 四大精髓
  '#b7c695'  // 代表人物
]
const bgColor = '#2E2733'

// 数据结构
const data = [
  {
    name: '历史发展',
    itemStyle: { color: '#c3e571' },
    children: [
      { name: '唐', value: 1, itemStyle: { color: '#d4f18f' } },
      { name: '宋', value: 1, itemStyle: { color: '#d4f18f' } },
      { name: '明', value: 1, itemStyle: { color: '#d4f18f' } },
      { name: '清', value: 1, itemStyle: { color: '#d4f18f' } }
    ]
  },
  {
    name: '表现形式',
    itemStyle: { color: '#b8d78d' },
    children: [
      { name: '煎茶', value: 1.33, itemStyle: { color: '#b8d78d' } },
      { name: '斗茶', value: 1.33, itemStyle: { color: '#b8d78d' } },
      { name: '功夫茶', value: 1.33, itemStyle: { color: '#b8d78d' } }
    ]
  },
  {
    name: '四大精髓',
    itemStyle: { color: '#7e8f57' },
    children: [
      { name: '和', value: 1, itemStyle: { color: '#98a869' } },
      { name: '静', value: 1, itemStyle: { color: '#98a869' } },
      { name: '怡', value: 1, itemStyle: { color: '#98a869' } },
      { name: '真', value: 1, itemStyle: { color: '#98a869' } }
    ]
  },
  {
    name: '代表人物',
    itemStyle: { color: '#b7c695' },
    children: [
      { name: '陆羽', value: 2, itemStyle: { color: '#c3d7a7' } },
      { name: '卢仝', value: 2, itemStyle: { color: '#c3d7a7' } }
    ]
  }
]

const initChart = () => {
  if (!chartRef.value) return

  chart = echarts.init(chartRef.value)

  const option = {
    backgroundColor: bgColor,
    color: colors,
    // 禁用所有交互
    tooltip: { show: false },
    series: [{
      type: 'sunburst',
      center: ['50%', '50%'],
      radius: ['10%', '90%'],
      data: data,
      // 禁用动画
      animation: false,
      // 禁用高亮
      emphasis: { disabled: true },
      // 禁用点击
      silent: true,
      label: {
        show: true,
        rotate: 'radial',
        color: '#000',
        fontSize: 25,
        fontFamily: '华文行楷',
        formatter: '{b}'
      },
      itemStyle: {
        borderColor: bgColor,
        borderWidth: 1,
        borderRadius: 2
      },
      levels: [
        {
          r0: '10%',
          r: '30%',
          itemStyle: { color: colors[0] },
          label: { rotate: 'tangential' }
        },
        {
          r0: '30%',
          r: '60%',
          itemStyle: { color: colors[1] },
          label: { rotate: 0 }
        },
        {
          r0: '60%',
          r: '90%',
          itemStyle: { color: colors[2] },
          label: { position: 'inside' }
        }
      ]
    }]
  }

  chart.setOption(option)
  chart.resize()
}

const handleResize = () => {
  chart?.resize()
}

onMounted(() => {
  initChart()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  chart?.dispose()
  window.removeEventListener('resize', handleResize)
})
</script>

<style scoped>
.parent-container {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: #2e2733;
}

.chart-container {
  flex: 1;
  position: relative;
  min-height: 600px;
  padding: 20px;
}

.sunburst-chart {
  width: 100%;
  height: 100%;
  min-height: inherit;
}

@media (max-width: 768px) {
  .parent-container {
    height: 80vh;
  }
  .chart-container {
    min-height: 400px;
    padding: 10px;
  }
}

@media (max-width: 480px) {
  .parent-container {
    height: 70vh;
  }
  .chart-container {
    min-height: 300px;
    padding: 5px;
  }
}
</style>