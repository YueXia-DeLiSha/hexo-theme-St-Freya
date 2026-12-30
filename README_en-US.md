<!-- Modified by YueXia-DeLiSha -->

English丨[简体中文](README.md)丨[繁體中文](README_zh-Hant.md) 丨 [Español](README_es-ES.md)

> **St Freya** is a modified fork based on [Hexo Solitude](https://github.com/everfu/hexo-theme-solitude) (Apache-2.0, Copyright 2024 - Present everfu). Original copyright, attribution and license notices are retained. See [NOTICE.md](./NOTICE.md), [MODIFICATION_SCOPE.md](./MODIFICATION_SCOPE.md), [NON_COMMERCIAL_NOTICE.md](./NON_COMMERCIAL_NOTICE.md) and [CHANGELOG.md](./CHANGELOG.md).

<div align="center">

<img src="source/img/logo.png" width="120" height="120" alt="St Freya logo" />

# St Freya（圣芙蕾雅主题）

An elegant Hexo theme forked from Hexo Solitude, with the Chinese name **圣芙蕾雅主题** (St Freya Theme). It features adaptive landscape / portrait / square cover layouts, configurable site background with frosted glass, footer extensions, Pjax, PWA, LaTeX and multiple comment systems.

Original theme design authorized by [@张洪 Heo](https://github.com/zhheo); this fork customizes the theme based on Solitude.

[![Release](https://img.shields.io/github/v/release/YueXia-DeLiSha/hexo-theme-St-Freya)](https://github.com/YueXia-DeLiSha/hexo-theme-St-Freya/releases)
![license](https://img.shields.io/github/license/YueXia-DeLiSha/hexo-theme-St-Freya?color=FF5531)
[![Stars](https://img.shields.io/github/stars/YueXia-DeLiSha/hexo-theme-St-Freya)](https://github.com/YueXia-DeLiSha/hexo-theme-St-Freya/stargazers)
![hexo version](https://img.shields.io/badge/hexo-7.0.0+-blue?logo=hexo&logoColor=white)
![node version](https://img.shields.io/badge/node-%3E%3D18-white?logo=node.js&logoColor=white)

</div>

<p align="center">
  <img src="source/img/brand/solitude-banner.webp" width="960" height="540" alt="St Freya banner" />
</p>

## New features compared with upstream Solitude

- Automatic cover orientation adaptation (landscape / portrait / square) with unified card heights (`index_post_list.cover_adapt`)
- Configurable site background image and frosted glass effect (`background.*`), with a mobile background switch (`background.mobile_enable`)
- Transparent mobile category bar with individual frosted-glass pill buttons (the selected pill keeps the theme color)
- Configurable sidebar info-card background image (`aside.my_card.background`), avatar overlay removed
- Configurable navigation hover text color (`theme_color.nav_hover_text`); academy-style default Chinese labels: 学园档案室 / 档案分类处 / 档案标签 / 关于学园
- Footer extended info (site badge / runtime / visitors image, `footer.extra.*`) and footer image links (`footer-extends`, left / right groups via `direction`)
- Article page header automatically uses the current post cover as a blurred, darkened background
- Branding for St Freya（圣芙蕾雅主题）: default site name, CLI banner, console brand and footer attribution, keeping the `Based on Solitude` credit

For configuration fields, defaults and examples, see [docs/features.md](./docs/features.md) (Chinese).

### Inherited from upstream Solitude

- Pjax page loading, LazyLoad, PWA offline support
- Comments (Twikoo, Waline, Valine, Artalk, Giscus), dual comment systems supported
- Light / dark mode switching
- Lightbox (medium-zoom, fancybox), LaTeX, AI summary, code highlighting
- Special pages: short posts, equipment, online tools, music, friend links, gallery, Douban, danmaku guestbook

> Please open an [issue](https://github.com/YueXia-DeLiSha/hexo-theme-St-Freya/issues) if you have any questions.

## Installation & Usage

1. Clone the theme into your Hexo project's themes directory:

   ```bash
   git clone https://github.com/YueXia-DeLiSha/hexo-theme-St-Freya.git themes/st-freya
   ```

   Or install the npm package (after publishing):

   ```bash
   npm i hexo-theme-st-freya
   ```

2. Enable the theme in your site `_config.yml`:

   ```yaml
   theme: st-freya
   ```

3. See [_config.yml](./_config.yml) for theme configuration, [docs/features.md](./docs/features.md) (Chinese) for the feature list and configuration guide of additions over upstream Solitude, and [docs/cover-adapt.md](./docs/cover-adapt.md) for architecture and options of the new features. For more basic configuration, refer to the [Solitude documentation](https://solitude.js.org/).

## Browser Extension API

The browser runtime uses native ES modules and exposes one stable extension entry point through `window.Solitude`:

- `navigate(url)`, `refresh()`, `copy(text)`, `toggleTheme()`
- `loadScript(url, options)`, `loadStyle(url, options)`
- `on(event, handler)` supporting `ready`, `beforeNavigate`, `afterNavigate`, `themeChange`

`on` returns an unsubscribe function. The legacy `sco`, `utils`, `pjax`, `GLOBAL_CONFIG`, and `PAGE_CONFIG` globals are no longer public APIs; custom scripts should migrate to `window.Solitude`.

## Copyright & Attribution

- This theme is modified from [everfu/hexo-theme-solitude](https://github.com/everfu/hexo-theme-solitude). Original copyright belongs to everfu and is licensed under [Apache-2.0](./LICENSE).
- Original theme design authorized by [@张洪 Heo](https://github.com/zhheo).
- Fork additions and modifications are maintained by YueXia-DeLiSha. See [NON_COMMERCIAL_NOTICE.md](./NON_COMMERCIAL_NOTICE.md) and [CHANGELOG.md](./CHANGELOG.md).
- Derivative works must retain the theme copyright information and the `Based on Solitude` attribution.
- Demo artist images are owned by their respective artists; miHoYo official promotional images and game elements remain the property of miHoYo (see [NOTICE.md](./NOTICE.md)).

[Apache-2.0](./LICENSE) License &copy; 2024-Present [everfu](https://github.com/everfu) (original work); St Freya modifications &copy; 2026 [YueXia-DeLiSha](https://github.com/YueXia-DeLiSha)
