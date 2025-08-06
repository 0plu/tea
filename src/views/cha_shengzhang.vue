<script setup>
import cha_bg from '../components/cha_bg.vue';
import { ref } from 'vue'
import cha_navigation from '../components/cha_navigation.vue'
import cha_sidebar from '../components/cha_sidebar.vue'

const activeSection = ref(null)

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

const titleImg = [
  'src/assets/shengzhang/4.png',
  'src/assets/shengzhang/5.png',
  'src/assets/shengzhang/6.png',
]

const textIntro = [
  `<ul class="tea-condition">
    <li>
      <strong>雨量均匀，温度适宜</strong><br>
        茶树性喜潮湿，需要量多而均匀的雨水，长期干旱，或湿度太低，或雨量少于1500毫米的地区，都不适宜茶树生长；湿度太大时，茶易发生霉病、茶饼病等。在茶树生长期间，月降水量通常不能少于130毫米。茶树要求土壤相对持水量在60%~90%之间，以70%-80%为宜。空气湿度以80%~90%为宜。
    </li>
    <br />
    <li>
      <strong>适宜的温度：18℃~25℃</strong><br>
        茶树的生长过程中有三个温度界限，称为三基点温度：最适温度、最低温度和最高温度。茶树在最适温度下(18~25℃)生长发育效果最好，速度最快，品质最佳。在最低(低于5℃)和最高(高于40℃)温度下，无法到达茶树的成长条件，茶树会停止生长发育，仅能维持生命活动。
    </li>
    <br />
    <li>
      <strong>充足的光照</strong><br>
        日光的长短强弱直接影响茶叶的品质和数量。在日光充足的照射下，茶树生长健全，适合制作红茶；在弱光之下，如适当遮阴，则业内组织发育被抑制，叶质柔软，适合制作绿茶。茶树耐荫，但也需要一定的光照，在比较荫蔽、多漫射光的条件下，新梢内含物丰富，嫩度好，品质高。
    </li>
  </ul>`,

  `<ul class="tea-condition">
    <li>
      <strong>酸性要求：</strong><br>
        需深厚、排水良好的酸性土壤，PH值4.5~6最佳。<br>
        适种土壤包括：砖红壤/赤红壤/红壤/黄壤/黄棕壤/棕壤/褐土/紫色土等。
    </li>
    <br />
    <li>
      <strong>忌钙特性：</strong><br>
        土壤钙含量过高会导致茶树低矮黄瘦，严重影响正常生长。
    </li>
  </ul>`,

  `<ul class="tea-condition">
    <li>
      <strong>光照需求：</strong><br>
        需长时间柔和光照，使茶芽柔嫩、芬芳物质增多，茶味醇而不苦涩。
    </li>
    <br />
    <li>
      <strong>海拔影响：</strong><br>
        高海拔地区紫外线更强，能提升茶叶水色品质和出芽率。<br>
        通常海拔越高茶叶品质越优。
    </li>
  </ul>`
]
const handleClick = (section) => {
  activeSection.value = section
}
</script>

<template>
  <cha_bg bgImage="src/assets/shengzhang/bg.png"> </cha_bg>
  <cha_navigation currentPath="/know"></cha_navigation>
  <cha_sidebar :paths="paths" :currentIndex="2"></cha_sidebar>

  <div
    class="qihou"
    v-if="activeSection !== 'qihou'"
    @click="handleClick('qihou')"
  ></div>
  <div
    class="dixing"
    v-if="activeSection !== 'dixing'"
    @click="handleClick('dixing')"
  ></div>
  <div
    class="turang"
    v-if="activeSection !== 'turang'"
    @click="handleClick('turang')"
  ></div>

  <div class="intro" v-if="!activeSection">
    <p>
      烹一壶好茶，闲敲棋子落灯花，令人醉心向往。一壶好茶根源于一片片好茶叶，从茶种发芽的那一刻起，便开始漫漫成长之路。不同地区的茶又分出不同品种的茶，从古至今，源远流长，从南至北，遍地茶香。
    </p>
    <br />
    <p>
      西湖的龙井、洞庭的碧螺春、武夷的岩茶、安溪的铁观音、祁门的红茶、临沧的普洱……一方水土养一方人，好山养好茶。
    </p>
    <br />
    <p>
      茶树作为常绿灌木，适应力非常强。但是想要产出的茶叶又多又好，就必须在种植条件上下功夫。
    </p>
  </div>
  <div class="intro_main" v-if="activeSection" :key="activeSection">
    <div
      class="title"
      :style="{
        backgroundImage: `url(${
          titleImg[
            activeSection === 'qihou' ? 0 : activeSection === 'dixing' ? 1 : 2
          ]
        })`,
      }"
    ></div>
    <div
      class="text_intro"
      v-html="
        activeSection === 'qihou'
          ? textIntro[0]
          : activeSection === 'dixing'
          ? textIntro[1]
          : textIntro[2]
      "
    ></div>
  </div>
</template>

<style scoped>
.qihou,
.turang,
.dixing {
  cursor: pointer;
  position: absolute;
  width: 10.2%;
  height: 8%;
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
  z-index: 3;
  transition: all 0.5s cubic-bezier(0.075, 0.82, 0.165, 1);
}
.qihou:hover,
.turang:hover,
.dixing:hover {
  transform: scale(1.2);
}
.qihou {
  top: 24.7%;
  right: 18.6%;
  background-image: url('src/assets/shengzhang/1.png');
}
.dixing {
  bottom: 45.1%;
  right: 0.4%;
  background-image: url('src/assets/shengzhang/2.png');
}
.turang {
  bottom: 7.9%;
  right: 33.9%;
  background-image: url('src/assets/shengzhang/3.png');
}

.intro {
  /* display: none; */
  line-height: 1.5;
  font-family: 'STXinwei';
  font-size: 1.6vw;
  text-indent: 2em;
  position: absolute;
  top: 31%;
  left: 14%;
  width: 46.9%;
  height: 38%;
  /* background: rgba(0, 0, 0, 0.5); */
  z-index: 2;
}
.intro_main {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeIn 0.5s ease forwards;
  display: flex;
  flex-direction: column;
  position: absolute;
  top: 13%;
  left: 12%;
  width: 52%;
  height: 76.6%;
  /* background: rgba(0, 0, 0, 0.5); */
  z-index: 2;
  justify-content: center;
}
@keyframes fadeIn {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.title {
  width: 28.9%;
  height: 15.7%;
  margin-bottom: 2%;
  /* background-image: url('src/assets/shengzhang/4.png'); */
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
}
.text_intro {
  width: 100%;
  height: auto;
  font-size: 1.4vw;
  text-indent: 2em;
  font-family: 'STXinwei';
}
/* 修改后的样式 */
:deep(.tea-condition) {
  list-style: none;
  padding-left: 1.5em;
  text-indent: 0.1em;
  margin: 15px 0; /* 增加列表整体间距 */
}

:deep(.tea-condition li) {
  line-height: 1.2; /* 调整行高 */
  position: relative;
}
</style>