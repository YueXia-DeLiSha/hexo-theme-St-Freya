<!-- Modified by YueXia-DeLiSha -->

[English](README_en-US.md)丨[简体中文](README.md)丨繁體中文丨 [Español](README_es-ES.md)

> **St Freya** 是基於 [Hexo Solitude](https://github.com/everfu/hexo-theme-solitude)（Apache-2.0，Copyright 2024 - Present everfu）的修改版 Fork，遵循 Apache-2.0 協議並保留原作者版權與署名。詳見 [NOTICE.md](./NOTICE.md)、[MODIFICATION_SCOPE.md](./MODIFICATION_SCOPE.md)、[NON_COMMERCIAL_NOTICE.md](./NON_COMMERCIAL_NOTICE.md) 與 [CHANGELOG.md](./CHANGELOG.md)。

<div align="center">

<img src="source/img/logo.png" width="120" height="120" alt="St Freya logo" />

# St Freya（圣芙蕾雅主题）

**圣芙蕾雅主题（St Freya）** 是一款基於 Hexo Solitude 二次開發的優雅 Hexo 主題：在保留原主題全部功能的基礎上，新增文章封面橫豎屏自適應、網站背景與毛玻璃、頁腳擴展模組、頁腳擴展圖片連結與學園風格中文命名等功能。

原主題設計由 [@張洪 Heo](https://github.com/zhheo) 授權，本 Fork 在 Solitude 基礎上進行個性化改造。

[![Release](https://img.shields.io/github/v/release/YueXia-DeLiSha/hexo-theme-St-Freya)](https://github.com/YueXia-DeLiSha/hexo-theme-St-Freya/releases)
![license](https://img.shields.io/github/license/YueXia-DeLiSha/hexo-theme-St-Freya?color=FF5531)
[![Stars](https://img.shields.io/github/stars/YueXia-DeLiSha/hexo-theme-St-Freya)](https://github.com/YueXia-DeLiSha/hexo-theme-St-Freya/stargazers)
![hexo version](https://img.shields.io/badge/hexo-7.0.0+-blue?logo=hexo&logoColor=white)
![node version](https://img.shields.io/badge/node-%3E%3D18-white?logo=node.js&logoColor=white)

</div>

<p align="center">
  <img src="source/img/brand/solitude-banner.webp" width="960" height="540" alt="St Freya banner" />
</p>

## 相較於原主題新增功能

- 文章封面橫屏 / 豎屏 / 方形自動適配排版，卡片高度統一
- 網站背景圖與毛玻璃效果可設定
- 側邊欄資訊卡背景圖可設定，移除頭像遮擋
- 頁腳擴展資訊（站點徽標 / 運行時間 / 訪客統計圖）與頁腳擴展圖片連結（`footer-extends`，依 `direction` 分左右兩組）
- 移動端分類欄保持透明，未選中的膠囊按鈕單獨套用毛玻璃（選中項保留主題色）
- 文章頁頭圖自動使用目前文章封面作為模糊暗化背景
- 導航懸停文字色可設定（`theme_color.nav_hover_text`）；預設中文命名適配學園風格：学园档案室 / 档案分类处 / 档案标签 / 关于学园
### 繼承自原主題 Solitude

- 頁面懶載入（Pjax）、圖片懶載入（LazyLoad）、離線應用（PWA）
- 評論（Twikoo、Waline、Valine、Artalk、Giscus），支援雙評論
- 晝夜切換（ColorMode）
- 燈箱（medium-zoom、fancybox）、數學公式（LaTeX）、AI 摘要、程式碼高亮
- 特色頁面：即刻短文、我的裝備、線上工具、音樂館、友鏈魚塘、相簿頁、豆瓣頁、彈幕留言頁

> 如有問題請提 [issue](https://github.com/YueXia-DeLiSha/hexo-theme-St-Freya/issues)

## 安裝與使用

1. 將主題克隆到 Hexo 專案的主題目錄：

   ```bash
   git clone https://github.com/YueXia-DeLiSha/hexo-theme-St-Freya.git themes/st-freya
   ```

   或安裝 npm 套件（發布後可用）：

   ```bash
   npm i hexo-theme-st-freya
   ```

2. 在站點 `_config.yml` 中啟用主題：

   ```yaml
   theme: st-freya
   ```

3. 主題設定見 [_config.yml](./_config.yml)，新增功能的架構與設定說明見 [docs/features.md](./docs/features.md)（簡體中文，相較原主題新增功能與完整設定說明）與 [docs/cover-adapt.md](./docs/cover-adapt.md)。更多基礎設定可參考 [Solitude 文件](https://solitude.js.org/)。

## 瀏覽器擴充 API

主題瀏覽器腳本使用原生 ES 模組，並透過 `window.Solitude` 提供穩定擴充入口：

- `navigate(url)`、`refresh()`、`copy(text)`、`toggleTheme()`
- `loadScript(url, options)`、`loadStyle(url, options)`
- `on(event, handler)`，支援 `ready`、`beforeNavigate`、`afterNavigate`、`themeChange`

`on` 回傳取消訂閱函式。舊版的 `sco`、`utils`、`pjax`、`GLOBAL_CONFIG` 和 `PAGE_CONFIG` 不再作為公開 API；自訂腳本應遷移到 `window.Solitude`。

## 版權與來源

- 本主題基於 [everfu/hexo-theme-solitude](https://github.com/everfu/hexo-theme-solitude) 修改，原始版權歸 everfu 所有，採用 [Apache-2.0](./LICENSE) 授權。
- 原主題設計由 [@張洪 Heo](https://github.com/zhheo) 授權。
- 本 Fork 新增與修改部分由 YueXia-DeLiSha 維護，附加非商業聲明見 [NON_COMMERCIAL_NOTICE.md](./NON_COMMERCIAL_NOTICE.md)，完整修改清單見 [CHANGELOG.md](./CHANGELOG.md)。
- 二次創作請保留主題版權資訊與 `Based on Solitude` 來源說明。
- 演示用的畫師圖片均為畫師本人所有；米哈遊官方宣傳圖及遊戲元素版權歸米哈遊所有（詳見 [NOTICE.md](./NOTICE.md)）。

[Apache-2.0](./LICENSE) License &copy; 2024-Present [everfu](https://github.com/everfu)（原始作品）；St Freya 修改部分 &copy; 2026 [YueXia-DeLiSha](https://github.com/YueXia-DeLiSha)
