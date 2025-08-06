module.exports = {
    root: true,
    env: {
      node: true,
    },
    extends: [
      'plugin:vue/vue3-essential', // Vue 3 基础规则
      'eslint:recommended', // ESLint 推荐规则
      'plugin:prettier/recommended', // Prettier 推荐规则
    ],
    parserOptions: {
      parser: '@babel/eslint-parser', // 使用 Babel 解析器
    },
    rules: {
      'prettier/prettier': 'error', // 启用 Prettier 规则
      'vue/multi-word-component-names': 'off', // 允许单文件组件名
    },
  };