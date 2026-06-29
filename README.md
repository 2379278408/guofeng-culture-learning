# 国风文化学习站

## 项目简介

`国风文化学习站` 是一个基于 `Vue 3 + Vite + Vue Router` 开发的前端项目。

项目围绕中国传统文化学习场景展开，提供本地注册登录、诗词学习、汉字释义查询、节日纪念日浏览、农历黄历查看、历史上的今天等功能。项目采用纯前端实现方式，无需复杂后端，远程内容通过 `xiaoapi.cn` 提供的免费 API 获取。

## 功能概览

本项目共 5 个页面：

1. 登录页
2. 注册页
3. 首页
4. 诗词学习页
5. 节日历史页

### 1. 登录页

- 使用本地 `localStorage` 实现账号登录
- 已登录用户自动进入首页

### 2. 注册页

- 使用本地 `localStorage` 保存注册账号
- 支持重复用户名校验

### 3. 首页

- 调用语录接口展示每日文化语句
- 调用诗词接口展示精选诗词内容

### 4. 诗词学习页

- 输入诗词名称后查询诗词正文
- 展示作者、朝代、赏析、逐句解读
- 点击诗词正文中的汉字，可查询拼音、释义、组词

### 5. 节日历史页

- 展示今日纪念日和下一个纪念日
- 展示农历、干支、星宿、黄历信息
- 展示历史上的今天事件列表

## 技术栈

- Vue 3
- Vue Router 4
- Vite
- 原生 HTML / CSS / JavaScript
- localStorage

## 使用的外部 API

项目调用了 `https://xiaoapi.cn/` 的免费接口，实际请求地址来自 `https://api.suol.cc/v1/`。

本项目使用的接口包括：

- `zs_yulu.php`：语录
- `shici.php`：诗词
- `hanzi.php`：汉字字典
- `festival.php`：纪念日
- `nongli.php`：农历黄历
- `lssdjt.php`：历史上的今天

## 本地运行方法

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发环境

```bash
npm run dev
```

### 3. 打包项目

```bash
npm run build
```

## 项目目录结构

```text
.
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── README.md
└── src
    ├── App.vue
    ├── main.js
    ├── styles.css
    ├── components
    │   ├── AppShell.vue
    │   └── StatusCard.vue
    ├── router
    │   └── index.js
    ├── utils
    │   ├── api.js
    │   └── auth.js
    └── views
        ├── CultureView.vue
        ├── HomeView.vue
        ├── LoginView.vue
        ├── PoetryView.vue
        └── RegisterView.vue
```

## 项目特点

- 页面结构完整
- 使用真实外部 API，功能清晰
- 无需后端，部署和运行成本低
- 界面采用国风文化主题，视觉统一
- 项目结构清晰，便于维护和扩展

## 注意事项

- 本项目登录注册为本地模拟，用于前端功能验证
- 外部 API 内容由第三方提供，若接口短时不可用，页面会显示错误提示
- 若首次打开页面为空，请确认网络正常并刷新页面重试

## 作者说明

本项目重点体现前端页面组织能力、路由管理、接口调用、状态处理与界面设计能力。
