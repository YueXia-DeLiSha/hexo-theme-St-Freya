<!-- Modified by YueXia-DeLiSha -->

[English](README_en-US.md)丨简体中文丨[繁体中文](README_zh-Hant.md) 丨 [Español](README_es-ES.md)

> **St Freya** 是基于 [Hexo Solitude](https://github.com/everfu/hexo-theme-solitude)（Apache-2.0，Copyright 2024 - Present everfu）的修改版 Fork，遵循 Apache-2.0 协议并保留原作者版权与署名。详见 [NOTICE.md](./NOTICE.md)、[MODIFICATION_SCOPE.md](./MODIFICATION_SCOPE.md)、[NON_COMMERCIAL_NOTICE.md](./NON_COMMERCIAL_NOTICE.md) 与 [CHANGELOG.md](./CHANGELOG.md)。

<div align="center">

<img src="source/img/logo.png" width="120" height="120" alt="St Freya logo" />

# St Freya

一款基于 Hexo Solitude 二次开发的优雅 Hexo 主题，支持文章封面横竖屏自适应、网站背景与毛玻璃、懒加载、PWA、LaTeX 以及多种评论系统。

原主题设计由 [@张洪 Heo](https://github.com/zhheo) 授权，本 Fork 在 Solitude 基础上进行个性化改造。

[![Release](https://img.shields.io/github/v/release/YueXia-DeLiSha/hexo-theme-St-Freya)](https://github.com/YueXia-DeLiSha/hexo-theme-St-Freya/releases)
![license](https://img.shields.io/github/license/YueXia-DeLiSha/hexo-theme-St-Freya?color=FF5531)
[![Stars](https://img.shields.io/github/stars/YueXia-DeLiSha/hexo-theme-St-Freya)](https://github.com/YueXia-DeLiSha/hexo-theme-St-Freya/stargazers)
![hexo version](https://img.shields.io/badge/hexo-7.0.0+-blue?logo=hexo&logoColor=white)
![node version](https://img.shields.io/badge/node-%3E%3D18-white?logo=node.js&logoColor=white)

</div>

<p align="center">
  <img src="source/img/brand/solitude-banner.webp" width="960" height="540" alt="St Freya banner" />
</p>

## 特性

- 文章封面横屏 / 竖屏 / 方形自动适配排版，卡片高度统一
- 网站背景图与毛玻璃效果可配置
- 侧边栏信息卡背景图可配置，移除头像遮挡
- 页面懒加载（Pjax）、图片懒加载（LazyLoad）、离线应用（PWA）
- 评论（Twikoo、Waline、Valine、Artalk、Giscus），支持双评论
- 昼夜切换（ColorMode）
- 灯箱（medium-zoom、fancybox）、数学公式（LaTeX）、AI 摘要、代码高亮
- 特色页面：即刻短文、我的装备、在线工具、音乐馆、友链鱼塘、相册页、豆瓣页、弹幕留言页

> 如有问题请提 [issue](https://github.com/YueXia-DeLiSha/hexo-theme-St-Freya/issues)

## 安装与使用

1. 将主题克隆到 Hexo 项目的主题目录：

   ```bash
   git clone https://github.com/YueXia-DeLiSha/hexo-theme-St-Freya.git themes/st-freya
   ```

   或安装 npm 包（发布后可用）：

   ```bash
   npm i hexo-theme-st-freya
   ```

2. 在站点 `_config.yml` 中启用主题：

   ```yaml
   theme: st-freya
   ```

3. 主题配置见 [_config.yml](./_config.yml)，新增功能的架构与配置说明见 [docs/cover-adapt.md](./docs/cover-adapt.md)。更多基础配置可参考 [Solitude 文档](https://solitude.js.org/)。

## 浏览器扩展 API

主题浏览器脚本使用原生 ES 模块，并通过 `window.Solitude` 提供稳定扩展入口：

- `navigate(url)`、`refresh()`、`copy(text)`、`toggleTheme()`
- `loadScript(url, options)`、`loadStyle(url, options)`
- `on(event, handler)`，支持 `ready`、`beforeNavigate`、`afterNavigate`、`themeChange`

`on` 返回取消订阅函数。旧版的 `sco`、`utils`、`pjax`、`GLOBAL_CONFIG` 和 `PAGE_CONFIG` 不再作为公开 API；自定义脚本应迁移到 `window.Solitude`。

## 版权与来源

- 本主题基于 [everfu/hexo-theme-solitude](https://github.com/everfu/hexo-theme-solitude) 修改，原始版权归 everfu 所有，采用 [Apache-2.0](./LICENSE) 许可。
- 原主题设计由 [@张洪 Heo](https://github.com/zhheo) 授权。
- 本 Fork 新增与修改部分由 YueXia-DeLiSha 维护，附加非商业声明见 [NON_COMMERCIAL_NOTICE.md](./NON_COMMERCIAL_NOTICE.md)，完整修改清单见 [CHANGELOG.md](./CHANGELOG.md)。
- 二次创作请保留主题版权信息与 `Based on Solitude` 来源说明。
- 演示用的画师图片均为画师本人所有；米哈游官方宣传图及游戏元素版权归米哈游所有（详见 [NOTICE.md](./NOTICE.md)）。

[Apache-2.0](./LICENSE) License &copy; 2024-Present [everfu](https://github.com/everfu)（原始作品）；St Freya 修改部分 &copy; 2026 [YueXia-DeLiSha](https://github.com/YueXia-DeLiSha)
