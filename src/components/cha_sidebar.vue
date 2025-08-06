<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps({
  paths: {
    type: Array,
    required: true
  },
  currentIndex: { type: Number, default: -1 }
})

const router = useRouter()
const activeIndex = ref(-1)
const isClickTriggered = ref(false)

const handleClick = (index, path) => {
  isClickTriggered.value = true // 点击后标记为激活状态
  router.push(path)
  // 可选：如果希望点击后主动通知父组件更新（需配合自定义事件）
  // emit('update:currentIndex', index)
}
</script>

<template>
  <div class="sidebar_container">
    <div
      v-for="(path, index) in props.paths"
      :key="index"
      :class="[
        'side_i',
        `side_i_${index + 1}`,
        {
          active:
            // 满足以下任意条件时激活：
            // 1. 父组件传递的当前激活索引匹配
            // 2. 鼠标悬停时的临时激活（非点击状态，可根据需求调整）
            currentIndex === index + 1 ||
            (activeIndex === index && !isClickTriggered), // 可选：点击后保持激活，悬停时临时激活
        },
      ]"
      :style="{ backgroundImage: `url(${path.icon})` }"
      @mouseover="activeIndex = index"
      @mouseleave="activeIndex = -1"
      @click="handleClick(index, path.path)"
    ></div>
  </div>
</template>

<style scoped>
.sidebar_container {
  position: absolute;
  left: 0%;
  top: 23%;
  width: 10.4%;
  height: 30%;
  /* background-color: rgba(0, 0, 0, 0.5); */
  z-index: 99;
}
.side_i {
  cursor: pointer;
  position: relative;
  right: 70%;
  top: 0%;
  width: 100%;
  height: 20%;
  /* background: rgba(110, 110, 110, 0.5); */
  margin-top: 1vh;
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
  transition: all 0.3s ease-in-out;
}
.side_i.active {
  right: 0% !important;
}
</style>