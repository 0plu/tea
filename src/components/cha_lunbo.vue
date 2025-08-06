<script setup>
import { ref, onMounted, watch } from 'vue';

const props = defineProps({
  currentIndex: {
    type: Number,
    default: 0
  }
})

// 图片数据
const items = ref([]);

// 生成图片数据的函数
const generateItems = () => {
  items.value = [
    { id: 1, url: `./src/assets/poem/${props.currentIndex * 5 + 1}.png` },
    { id: 2, url: `./src/assets/poem/${props.currentIndex * 5 + 2}.png` },
    { id: 3, url: `./src/assets/poem/${props.currentIndex * 5 + 3}.png` },
    { id: 4, url: `./src/assets/poem/${props.currentIndex * 5 + 4}.png` },
    { id: 5, url: `./src/assets/poem/${props.currentIndex * 5 + 5}.png` },
  ];
};

// 初始化时生成图片数据
generateItems();

// 监听 currentIndex 的变化
watch(() => props.currentIndex, () => {
  generateItems();
});

// 当前图片顺序
const currentOrder = ref([0, 1, 2, 3, 4]); // 对应图片索引 [1,2,3,4,5]
const total = items.value.length;

// 布局参数
const config = {
  xOffsetStep: 100,     // 缩小水平偏移步长（原150）
  scaleStep: 0.7,       // 调整缩放系数（原0.6）
  rotateStep: 35,       // 减小旋转角度（原45）
  baseWidth: 40,        // 新增基准宽度参数（原48）
};

// 获取图片样式
const getItemStyle = (index) => {
  const position = currentOrder.value.indexOf(index);
  const dis = Math.abs(position - 2); // 距离中心的位置差

  // 计算偏移量
  let xOffset = (position - 2) * config.xOffsetStep;
  if (position !== 2) {
    xOffset += 100 * Math.sign(position - 2);
  }

  // 计算样式
  const scale = config.scaleStep ** dis;
  const rotateY = position === 2 ? 0 : config.rotateStep * -Math.sign(position - 2);

  return {
    transform: `translateX(${xOffset}px) scale(${scale}) rotateY(${rotateY}deg)`,
    zIndex: total - dis,
    // opacity: scale,
  };
};

// 点击图片处理
const handleItemClick = (clickedIndex) => {
  // 找到被点击图片在当前排序中的位置
  const currentPosition = currentOrder.value.indexOf(clickedIndex);

  // 计算需要移动的步数（到中心位置）
  const steps = currentPosition - 2;

  // 重新排列顺序
  if (steps > 0) {
    // 向右移动
    currentOrder.value = [
      ...currentOrder.value.slice(steps),
      ...currentOrder.value.slice(0, steps),
    ];
  } else if (steps < 0) {
    // 向左移动
    const absSteps = Math.abs(steps);
    currentOrder.value = [
      ...currentOrder.value.slice(total - absSteps),
      ...currentOrder.value.slice(0, total - absSteps),
    ];
  }
};

// 初始布局
onMounted(() => {
  // 初始布局不需要额外操作，因为 getItemStyle 是响应式的
});
</script>

<template>
  <div class="carousel">
    <div class="carousel-list">
      <img
        v-for="(item, index) in items"
        :key="item.id"
        class="carousel-item"
        :src="item.url"
        :style="getItemStyle(index)"
        @click="handleItemClick(index)"
        draggable="false"
      />
    </div>
  </div>
</template>

<style scoped>
.carousel {
  width: 100%;
  position: relative;
  height: 100%;
}

.carousel-list {
  width: 100%;
  height: 100%;
  position: relative;
  perspective: 1000px;
}

.carousel-item {
  width: 40vw;
  height: 100%;
  position: absolute;
  user-select: none;
  transition: 0.4s;
  left: 50%;
  top: 0;
  margin-left: -20vw;
  transform-origin: center center;
  cursor: pointer;
}
</style>