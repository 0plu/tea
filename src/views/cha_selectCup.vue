<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue'
import { EffectCoverflow, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-coverflow'
import 'swiper/css/pagination'

const modules = [EffectCoverflow, Pagination]

const coverflowEffect = {
  rotate: 0,
  stretch: 0,
  depth: 150,
  modifier: 2,
  slideShadows: false,
  scale: 0.8
}
</script>

<template>
  <swiper
    effect="coverflow"
    :slidesPerView="3"
    :centeredSlides="true"
    :loop="true"
    :spaceBetween="30"
    :modules="modules"
    :coverflowEffect="coverflowEffect"
    class="mySwiper"
  >
    <swiper-slide v-for="n in 9" :key="n">Slide {{ n }}</swiper-slide>
  </swiper>
</template>


<style scoped>
.swiper {
  width: 100%;
  padding: 50px 0;
  overflow: hidden;
}

.swiper-slide {
  width: 300px;
  height: 400px;
  background: #fff;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
  flex-shrink: 0;
}

.swiper-slide-active {
  transform: scale(1.2);
  z-index: 1;
}

.swiper-pagination {
  bottom: 20px !important;
}
</style>