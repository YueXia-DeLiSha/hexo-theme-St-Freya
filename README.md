<!-- Modified by YueXia-DeLiSha -->

[English](README_en-US.md)丨简体中文丨[繁体中文](README_zh-Hant.md) 丨 [Español](README_es-ES.md)

> **圣芙蕾雅主题（St Freya）** 是基于 [Hexo Solitude](https://github.com/everfu/hexo-theme-solitude)（Apache-2.0，Copyright 2024 - Present everfu）的修改版 Fork，遵循 Apache-2.0 协议并保留原作者版权与署名。详见 [NOTICE.md](./NOTICE.md)、[MODIFICATION_SCOPE.md](./MODIFICATION_SCOPE.md)、[NON_COMMERCIAL_NOTICE.md](./NON_COMMERCIAL_NOTICE.md) 与 [CHANGELOG.md](./CHANGELOG.md)。

<div align="center">

<img src="source/img/logo.png" width="120" height="120" alt="圣芙蕾雅主题（St Freya）logo" />

# 圣芙蕾雅主题（St Freya）

**圣芙蕾雅主题**（英文名 **St Freya**）是一款基于 Hexo Solitude 二次开发的优雅 Hexo 主题：在保留原主题全部功能的基础上，新增文章封面横竖屏自适应、网站背景与毛玻璃、页脚扩展模块、页脚扩展图片链接、学园风格中文命名等功能。

原主题设计由 [@张洪 Heo](https://github.com/zhheo) 授权，本 Fork 在 Solitude 基础上进行个性化改造。

[![Release](https://img.shields.io/github/v/release/YueXia-DeLiSha/hexo-theme-St-Freya)](https://github.com/YueXia-DeLiSha/hexo-theme-St-Freya/releases)
![license](https://img.shields.io/github/license/YueXia-DeLiSha/hexo-theme-St-Freya?color=FF5531)
[![Stars](https://img.shields.io/github/stars/YueXia-DeLiSha/hexo-theme-St-Freya)](https://github.com/YueXia-DeLiSha/hexo-theme-St-Freya/stargazers)
![hexo version](https://img.shields.io/badge/hexo-7.0.0+-blue?logo=hexo&logoColor=white)
![node version](https://img.shields.io/badge/node-%3E%3D18-white?logo=node.js&logoColor=white)

</div>

<p align="center">
  <img src="source/img/brand/solitude-banner.webp" width="960" height="540" alt="圣芙蕾雅主题（St Freya）banner" />
</p>

## 相较于原主题新增功能

> 以下是**圣芙蕾雅主题（St Freya）** 相较于上游 [Hexo Solitude](https://github.com/everfu/hexo-theme-solitude) 新增或改造的功能。每项功能的配置字段、默认值与完整示例见 [docs/features.md](./docs/features.md)（功能配置说明）。

| 功能 | 说明 | 配置项 |
| --- | --- | --- |
| 文章封面方向自适应 | 按封面图片真实比例自动识别横屏 / 竖屏 / 方形，自动切换列表卡片与文章页封面排版，同排卡片高度统一 | `index_post_list.cover_adapt` |
| 网站背景与毛玻璃 | 全站背景图 + 文章卡片 / 侧边栏卡片 / 归档面板 / 文章主体 / 页脚毛玻璃；支持深色背景图、遮罩、模糊半径与透明度 | `background.*` |
| 手机端背景开关 | `true` 手机端正常显示背景图；`false` 在 ≤768px 隐藏背景图并回退主题背景色 | `background.mobile_enable` |
| 移动端分类栏毛玻璃 | 分类栏本身保持透明，未选中的胶囊按钮单独应用毛玻璃，选中项保留主题色 | 自动（无开关） |
| 侧边栏信息卡自定义背景 | 信息卡支持背景图与暗色渐变遮罩，留空回退主题色渐变；不显示头像与贴纸 | `aside.my_card.background` |
| 导航悬停文字色 | 主题色背景上的悬停 / 选中态文字颜色，深浅模式分开配置 | `theme_color.nav_hover_text.dark` / `.light` |
| 页脚扩展信息 | 版权栏上方：左侧站点徽标 + 运行时间（每分钟刷新、兼容 Pjax），右侧访客统计图（可点击） | `footer.extra.*` |
| 页脚扩展图片链接 | 版权栏上方、`footer.extra` 之前按 `direction` 分左右两组插入图片链接；支持 `name` / `image` / `url` / `alt` / `rel` / `width` / `height`，移动端堆叠居中 | `footer-extends`（别名 `footer.extends`） |
| 学园风格默认中文命名 | 默认中文标签：学园档案室 / 档案分类处 / 档案标签 / 关于学园 | `nav.menu`、`languages/zh-CN.yml`、`languages/default.yml` |
| 文章页头图背景 | 文章页头图自动使用当前文章封面做模糊暗化背景，无封面时回退主题色 | 自动（无开关） |
| 品牌与署名定制 | 默认站点名、CLI 字符画、浏览器控制台与页脚署名为圣芙蕾雅主题（St Freya），并保留 `Based on Solitude` 来源说明 | `site.name.*` 等 |

## 原主题已有功能

以下功能继承自上游 Solitude，配置方式与原主题一致：

- 页面懒加载（Pjax）、图片懒加载（LazyLoad）、离线应用（PWA）
- 评论（Twikoo、Waline、Valine、Artalk、Giscus），支持双评论
- 昼夜切换（ColorMode）、本地搜索、相关文章、文章版权声明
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

3. 主题配置见 [_config.yml](./_config.yml)。圣芙蕾雅主题新增了哪些功能、每项功能怎么配置，见 [docs/features.md](./docs/features.md)（功能配置说明）；实现架构与源码契约见 [docs/cover-adapt.md](./docs/cover-adapt.md)。更多基础配置可参考 [Solitude 文档](https://solitude.js.org/)。

## 浏览器扩展 API

主题浏览器脚本使用原生 ES 模块，并通过 `window.Solitude` 提供稳定扩展入口：

- `navigate(url)`、`refresh()`、`copy(text)`、`toggleTheme()`
- `loadScript(url, options)`、`loadStyle(url, options)`
- `on(event, handler)`，支持 `ready`、`beforeNavigate`、`afterNavigate`、`themeChange`

`on` 返回取消订阅函数。旧版的 `sco`、`utils`、`pjax`、`GLOBAL_CONFIG` 和 `PAGE_CONFIG` 不再作为公开 API；自定义脚本应迁移到 `window.Solitude`。

## 版权与来源

- 圣芙蕾雅主题（St Freya）基于 [everfu/hexo-theme-solitude](https://github.com/everfu/hexo-theme-solitude) 修改，原始版权归 everfu 所有，采用 [Apache-2.0](./LICENSE) 许可。
- 原主题设计由 [@张洪 Heo](https://github.com/zhheo) 授权。
- 本 Fork 新增与修改部分由 YueXia-DeLiSha 维护，附加非商业声明见 [NON_COMMERCIAL_NOTICE.md](./NON_COMMERCIAL_NOTICE.md)，完整修改清单见 [CHANGELOG.md](./CHANGELOG.md)。
- 二次创作请保留主题版权信息与 `Based on Solitude` 来源说明。
- 演示用的画师图片均为画师本人所有；米哈游官方宣传图及游戏元素版权归米哈游所有（详见 [NOTICE.md](./NOTICE.md)）。

[Apache-2.0](./LICENSE) License &copy; 2024-Present [everfu](https://github.com/everfu)（原始作品）；圣芙蕾雅主题（St Freya）修改部分 &copy; 2026 [YueXia-DeLiSha](https://github.com/YueXia-DeLiSha)
