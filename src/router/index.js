// src/router/index.js
import { createRouter, createWebHistory } from "vue-router";

// 导入你的页面组件
// import HomePage from "@/views/HomePage.vue";
// import AboutPage from "@/views/AboutPage.vue";
import cha_poem from "../views/cha_poem.vue";
import test from "../views/test.vue";
import cha_selectTea from "../views/cha_selectTea.vue";
import cha_culture from "../views/cha_culture.vue";
import cha_makeTea from "../views/cha_makeTea.vue";
import cha_know from "../views/cha_know.vue";
import cha_selectCup from "../views/cha_selectCup.vue";
import cha_famous from "../views/cha_famous.vue";
import cha_qiyuan from "../views/cha_qiyuan.vue";
import cha_shengzhang from "../views/cha_shengzhang.vue";
import cha_zhizuo from "../views/cha_zhizuo.vue";
import cha_liu from "../views/cha_liu.vue";
import cha_xicha from "../views/cha_xicha.vue";
import cha_cengci from "../views/cha_cengci.vue";
import cha_jieshi from "../views/cha_jieshi.vue";
import cha_zhishi from "../views/cha_zhishi.vue";
import cha_paocha from "../views/cha_paocha.vue";

const routes = [
//   {
//     path: "/",          // 路径
//     name: "Home",       // 路由名称（可选）
//     component: HomePage // 对应的组件
//   },
// 添加重定向规则
  {
    path: "/",          // 根路径
    redirect: "/know"   // 重定向到 /poem
  },
  {
    path: "/poem",
    name: "Poem",
    component: cha_poem
  },
  {
    path: "/test",
    name: "Test",
    component: test
  },
  {
    path: "/selectTea",
    name: "SelectTea",
    component: cha_selectTea
  },
  {
    path: "/culture",
    name: "Culture",
    component: cha_culture
  },
  {
    path: "/makeTea",
    name: "MakeTea",
    component: cha_makeTea
  },
  {
    path: "/know",
    name: "Know",
    component: cha_know
  },
  {
    path: "/selectCup",
    name: "SelectCup",
    component: cha_selectCup
  },
  {
    path: "/famous",
    name: "Famous",
    component: cha_famous
  },
  {
    path: "/qiyuan",
    name: "Qiyuan",
    component: cha_qiyuan
  },
  {
    path: "/shengzhang",
    name: "Shengzhang",
    component: cha_shengzhang
  },
  {
    path: "/zhizuo",
    name: "Zhizuo",
    component: cha_zhizuo
  },
  {
    path: "/liu",
    name: "Liu",
    component: cha_liu
  },
  {
    path: "/xicha",
    name: "Xicha",
    component: cha_xicha
  },
  {
    path: "/cengci",
    name: "Cengci",
    component: cha_cengci
  },
  {
    path: "/jieshi",
    name: "Jieshi",
    component: cha_jieshi
  },
  {
    path: "/zhishi",
    name: "Zhishi",
    component: cha_zhishi
  },
  {
    path: "/paocha",
    name: "Paocha",
    component: cha_paocha
  },
];

const router = createRouter({
  history: createWebHistory(), // 使用 HTML5 历史模式
  routes                      // 路由配置
});

export default router;