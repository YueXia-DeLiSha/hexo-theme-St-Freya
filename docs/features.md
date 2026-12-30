# 圣芙蕾雅主题（St Freya）功能配置说明

> 所属项目：**圣芙蕾雅主题（St Freya）**（基于 `everfu/hexo-theme-solitude`，Apache-2.0）
> 适用版本：St Freya 4.1.0 及以上
> 文档日期：2026-12-30
> 相关文档：[README](../README.md)、[架构与实现说明](./cover-adapt.md)、[修改记录](../CHANGELOG.md)、[NOTICE](../NOTICE.md)

本文档只说明圣芙蕾雅主题（St Freya）各项功能**怎么配置**：有哪些配置项、默认值是什么、字段含义与示例。功能实现与修改记录见 [`docs/cover-adapt.md`](./cover-adapt.md) 与 [`CHANGELOG.md`](../CHANGELOG.md)。

---

## 1. 配置基础

- 所有配置项均写在**主题配置**中：主题目录下的 `_config.yml`，或站点根目录的 `_config.<theme>.yml` 覆盖文件（本站示例为 `_config.st-freya.yml`）。
- 各配置项在 `_config.yml` 中均带有注释与示例；`scripts/event/merge_config.js` 为支持的配置项提供兜底默认值。
- 修改配置后需重新生成：`hexo clean && hexo generate`；若修改了 `scripts/` 下的辅助函数，请重启 `hexo server`。
- 上游 Solitude 原有功能（Pjax、LazyLoad、PWA、评论、搜索、LaTeX、特色页面等）的配置方式不变，本文只列出 St Freya 新增 / 调整的部分。

---

## 2. 新增功能总览

| # | 功能 | 配置项 | 主题默认值 | 说明 |
| --- | --- | --- | --- | --- |
| 1 | 文章封面方向自适应 | `index_post_list.cover_adapt` | `true` | 按封面实际比例自动切换横屏 / 竖屏 / 方形卡片排版，同排卡片高度统一 |
| 2 | 网站背景与毛玻璃 | `background.*` | `enable: true`，`image: /img/site-bg-demo.webp` | 全站背景图 + 卡片 / 文章 / 页脚毛玻璃；含手机端背景开关 `mobile_enable` |
| 3 | 侧边栏信息卡自定义背景 | `aside.my_card.background` | `/img/card-info-bg.webp` | 信息卡支持背景图与可读性渐变遮罩；模板不显示头像与贴纸 |
| 4 | 导航悬停文字色 | `theme_color.nav_hover_text.dark` / `.light` | `#1b1c20` / `#ffffff` | 主题色背景上的悬停文字颜色，深浅模式分开配置 |
| 5 | 页脚扩展信息 | `footer.extra.*` | `enable: false` | 版权栏上方：左侧站点徽标 + 运行时间，右侧访客统计图 |
| 6 | 页脚扩展图片链接 | `footer-extends`（别名 `footer.extends`） | 空（不渲染） | 版权栏上方按 `direction` 分左右两组插入图片链接 |
| 7 | 中文默认命名 | `languages/zh-CN.yml`、`languages/default.yml`、`nav.menu` | 见 3.7 | 学园档案室 / 档案分类处 / 档案标签 / 关于学园 |
| 8 | 品牌与署名 | `site.name.*` 等 | St Freya | 站点名、CLI 字符画、页脚署名、控制台品牌 |
| 9 | 文章页头图背景 | 无（自动读取当前文章封面） | 自动 | 文章页头图使用当前封面模糊暗化；无封面时回退主题色 |

---

## 3. 功能配置详解

### 3.1 文章封面方向自适应

按封面图片真实宽高比自动识别方向，不改变横屏卡片的原有排版：

| 方向 | 判定条件（`width / height`） | 列表卡片 | 文章页封面卡片 |
| --- | --- | --- | --- |
| 横屏 `landscape` | `> 1.08` | 保持原有横幅 / 侧栏排版 | 保持 300px 宽，按实际比例展示 |
| 竖屏 `portrait` | `< 0.92` | 左图右文紧凑卡片，封面按竖版比例展示 | 高度 320px，宽度按比例自适应 |
| 方形 `square` | `0.92 ~ 1.08` | 左图右文紧凑卡片，封面 1:1 | 300px 宽方形卡片 |

```yaml
index_post_list:
  direction: column   # row / column
  column: 2           # 2：两列；3：三列
  cover: both         # row 模式下封面位置：both / left / right
  cover_adapt: true   # true 开启；false 关闭，恢复 Solitude 默认封面排版
```

- **配置项**：`index_post_list.cover_adapt`，布尔值，默认 `true`。
- **覆盖范围**：首页 / 分类页 / 标签页文章卡片与文章详情页右侧封面卡片；兼容 `column` / `row`、`column: 2 / 3`、桌面端与移动端、Pjax 与懒加载。
- **卡片高度**：由 `--cover-card-height` 统一控制（默认 `222px`；`column: 2/3` 且桌面宽度 ≥ 1300px 时为 `392px`；移动端 ≤ 768px 时为 `332px`）。
- **实现文件**：`source/js/cover-adapt.js`、`source/js/main.js`、`layout/includes/head/config.pug`、`source/css/_layout/recent-post.styl`、`source/css/_post/meta.styl`、`layout/includes/widgets/home/postList.pug`、`layout/includes/widgets/post/postMeta.pug`。
- 完整架构与验收说明见 [`cover-adapt.md`](./cover-adapt.md) 第 1–11 章。

### 3.2 网站背景与毛玻璃

```yaml
background:
  enable: true                    # 总开关；false 恢复原纯色背景
  image: /img/site-bg-demo.webp   # 背景图，本地路径或完整 URL
  dark_image:                     # 深色模式背景图；留空则复用 image
  size: cover                     # cover / contain / auto
  position: center                # center / top / bottom / left / right
  fixed: true                     # 滚动时背景是否固定（background-attachment）
  overlay: 0.25                   # 背景暗色遮罩透明度 0–1，越大越暗
  glass_blur: 18                  # 毛玻璃模糊半径，单位 px
  glass_opacity: 0.5              # 毛玻璃底色不透明度 0–1，越小越透明
  mobile_enable: true             # ≤ 768px 手机端是否显示背景图
```

| 字段 | 类型 | 主题默认 | 说明 |
| --- | --- | --- | --- |
| `enable` | boolean | `true` | 是否启用网站背景与毛玻璃；`false` 完全回退原纯色背景 |
| `image` | string | `/img/site-bg-demo.webp` | 浅色模式背景图；支持 `/img/...` 本地路径与 `https://...` 外链 |
| `dark_image` | string | 空 | 深色模式背景图；留空复用 `image` |
| `size` | string | `cover` | 背景尺寸：`cover` / `contain` / `auto` |
| `position` | string | `center` | 背景位置：`center` / `top` / `bottom` / `left` / `right` |
| `fixed` | boolean | `true` | 背景是否固定；`false` 为随页面滚动 |
| `overlay` | number | `0.25` | 背景上的黑色遮罩透明度（0–1） |
| `glass_blur` | number | `18` | 毛玻璃 `backdrop-filter: blur()` 半径（px） |
| `glass_opacity` | number | `0.5` | 毛玻璃底色不透明度（0–1）；深色模式下底色自动切换为深色 |
| `mobile_enable` | boolean | `true` | `true`：手机端正常显示背景；`false`：≤ 768px 隐藏背景图，回退主题背景色（`<body>` 追加 `site-bg-mobile-off` 类） |

- **渲染方式**：`layout/includes/layout.pug` 读取 `background.*`，把背景图、尺寸、位置、遮罩、模糊、透明度写为 `<html>` 上的 `--site-bg-*` / `--site-glass-*` CSS 变量；具体绘制在 `source/css/_layout/site-background.styl`。
- **毛玻璃作用范围**：文章卡片 `.recent-post-item`、侧边栏卡片 `.card-widget:not(.card-info)`、归档面板 `.archive-page-shell`、文章主体 `#post`（伪元素）、页脚 `#footer`。移动端（≤ 768px）顶部分类栏保持透明，未选中的胶囊按钮单独应用毛玻璃，选中项仍为主题色。
- **手机端隐藏背景图时**：`mobile_enable: false` 只在 ≤ 768px 移除背景图，页面回退为 `body` 纯色底；桌面端不受影响。
- **深色模式**：`html[data-theme='dark'] body.has-site-bg` 自动换用 `dark_image` 与深色玻璃变量。

### 3.3 侧边栏信息卡背景

```yaml
aside:
  my_card:
    background: /img/card-info-bg.webp  # 留空则使用主题色渐变背景
    description: 只有迎风，风筝才能飞得更高。
    state:
      morning: ✨ 早上好，新的一天开始了
      noon: 🍲 午餐时间
      afternoon: 🌞 下午好
      night: 早点休息
      goodnight: 晚安 😴
    witty_words: []                      # 随机展示的问候语列表
    information:                         # 社交图标：名称: 链接 || 图标类
      GitHub: https://github.com/everfu || fab fa-github
```

- **配置项**：`aside.my_card.background`，本地路径或完整 URL；`_config.yml` 默认 `/img/card-info-bg.webp`（米哈游官方宣传图，仅作演示，版权归米哈游所有）。
- **留空时**：不添加 `.card-info--custom-bg`，回退为主题色渐变背景。
- **自定义背景时**：模板输出 `--card-info-bg: url("...")`，样式在图片上叠加 `linear-gradient(to bottom, rgba(0,0,0,.3), rgba(0,0,0,.08) 40%, rgba(0,0,0,.72))` 暗色渐变，保证文字可读。
- **头像与贴纸**：信息卡模板不输出头像与贴纸节点，配置 `aside.my_card.author.img` / `sticker` 不会显示。
- **实现文件**：`layout/includes/widgets/aside/asideInfoCard.pug`、`source/css/_layout/aside.styl`。

### 3.4 导航悬停文字颜色

```yaml
theme_color:
  dark: "#ffc848"
  light: "#425AEF"
  nav_hover_text:
    dark: "#1b1c20"     # 深色模式下，悬停/选中主题色元素上的文字颜色
    light: "#ffffff"    # 浅色模式下，悬停/选中主题色元素上的文字颜色
```

- **配置项**：`theme_color.nav_hover_text.dark` / `.light`，十六进制颜色值。
- **作用范围**：所有使用主题色作背景的悬停 / 选中态文字（导航按钮、分页、归档年份按钮、文章元信息胶囊等），由 `source/css/_mode/index.styl` 输出 `--efu-nav-hover-text` 变量；在 `source/css/var.styl` 中读取。
- 未配置时由 `scripts/event/merge_config.js` 提供兜底默认值 `#1b1c20` / `#ffffff`。

### 3.5 页脚扩展信息（`footer.extra`）

```yaml
footer:
  extra:
    enable: true            # 总开关；false 时下面三项都不渲染
    badge:                  # 站点徽标
      enable: true
      image: /img/your-badge.webp   # 图片地址
      url: https://example.com/     # 点击跳转地址；留空则不可点击
      alt: St Freya
    runtime:                # 站点运行时间
      enable: true
      start: 2024-01-01 00:00:00    # 格式：yyyy-MM-dd HH:mm:ss
      prefix: 本站已运行
    visitors:               # 访客统计图
      enable: true
      image: /img/your-visitors.svg # 图片地址
      url:                            # 点击跳转地址；留空则不可点击
      alt: 访客计数
```

| 字段 | 说明 |
| --- | --- |
| `footer.extra.enable` | 总开关，必须为 `true`，且对应子项 `enable` 为 `true` 才渲染 |
| `badge.enable` / `image` / `url` / `alt` | 站点徽标：`image` 必填；`url` 非空时渲染为 `target="_blank" rel="noopener"` 链接，否则为纯 `<span>`；`alt` 用作提示与图片替代文本 |
| `runtime.enable` / `start` / `prefix` | 站点运行时间：`start` 必填，格式 `yyyy-MM-dd HH:mm:ss`；`prefix` 为显示前缀；前端按 `x年x月x天x时x分` 实时计算，每 60 秒刷新，并监听 `pjax:complete` / `DOMContentLoaded` |
| `visitors.enable` / `image` / `url` / `alt` | 访客统计图：`image` 必填；`url` 非空时渲染为 `target="_blank" rel="noopener"` 链接 |

- **DOM 位置**：`footer#footer` 内、`#footer-bar` 版权栏上方；`.footer-extra-inner` 桌面端左右分布（左：徽标 + 运行时间，右：访客图），≤ 768px 纵向居中堆叠。整块只有在存在有效子项时才渲染，不输出空占位。
- **样式**：`source/css/_layout/footer.styl` 的 `.footer-extra*`；徽标默认高 40px，访客图默认高 92px（移动端 80px），访客图带浅色圆角底衬（`rgba(255,255,255,.72)`）。
- **图片**：均带 `nolazyload` 类与 `loading="lazy"`，避免被主题懒加载占位图替换。
- **配置建议**：若旧版通过 `extends.body` 注入访客统计 / 徽标 / 运行时间代码，请删除这些注入并改用本配置，避免重复显示。

### 3.6 页脚扩展图片链接（`footer-extends`）

```yaml
# 顶层配置（推荐）；也可写在 footer.extends 下，同时存在时以 footer-extends 为准
footer-extends:
  - name: 圣芙蕾雅学园
    image: /img/your-badge.webp
    url: https://example.com/
    alt: 圣芙蕾雅学园
    rel: noopener noreferrer
    direction: left       # left / right
    width: 200
    height: 40
  # 第一项↑ 第二项↓
  - name: 第二个徽章
    image: /img/another-badge.webp
    url: https://example.org/
    direction: right
    height: 32
```

| 字段 | 说明 |
| --- | --- |
| `name` | 名称，用作链接的 `title` / `aria-label`；未填写 `image` 时作为文字链接显示；`name` 与 `image` 都为空时跳过该项 |
| `image` | 图片地址，本地路径或完整 URL |
| `url` | 点击跳转地址；留空时渲染为不可点击的 `<span>`，只展示图片或文字 |
| `alt` | 图片替代文本，留空时回退为 `name` |
| `rel` | 链接 `rel` 属性；未填写且为外部链接（`http(s)://` 或 `//`）时默认 `noopener noreferrer` |
| `direction` | `left` 或 `right`（不区分大小写，缺省或非法值按 `left` 处理），决定归入左侧组还是右侧组 |
| `width` / `height` | 图片尺寸；纯数字按 `px` 处理，支持 `px` / `rem` / `em` / `%` / `vw` / `vh` / `vmin` / `vmax` / `pt` / `ch` / `ex` 和 `auto`，非法值忽略；都不填时默认高 `30px`、宽自适应；只填一项时另一项为 `auto` |

- **位置与顺序**：`#footer-bar` 版权栏上方、`footer.extra` 之前，DOM 为 `.footer-extends > .footer-extends-inner > .footer-extends-group.footer-extends-left | .footer-extends-right > a | span.footer-extends-item > img`；没有任何有效项时整块不渲染。
- **链接行为**：外部链接自动 `target="_blank"`；站内链接当前页跳转，仅显式配置 `rel` 时输出该属性。
- **响应式**：桌面端左右两组分别靠左 / 靠右；≤ 768px 纵向堆叠并居中，组内自动换行。
- **实现文件**：`scripts/helper/footer_extends.js`（注册 `footer_extends()` 辅助函数，负责字段清洗、尺寸规范化与分组）、`layout/includes/footer.pug`（`footerExtendsList()` mixin）、`source/css/_layout/footer.styl`（`.footer-extends*`）。

### 3.7 默认中文命名与自定义

主题中文默认命名如下（用于 `zh-CN` 与兜底语言 `default.yml`）：

| 位置 | 默认命名 | 文案键 / 配置位置 |
| --- | --- | --- |
| 导航菜单 · 归档 | 学园档案室 | `nav.menu` 下的键名 |
| 导航菜单 · 分类 | 档案分类处 | `nav.menu` 下的键名 |
| 导航菜单 · 标签 | 档案标签 | `nav.menu` 下的键名 |
| 导航菜单 · 我的 | 关于学园 | `nav.menu` 下的键名 |
| 归档页浏览器标题 / 移动端侧边栏数据项 | 学园档案室 | `languages` → `page.archives` |
| 分类页 H1 / 浏览器标题 / 侧边栏数据项 | 档案分类处 | `page.category` / `page.categories` |
| 标签页 H1 / 浏览器标题 / 侧边栏数据项、标签区块标题 | 档案标签 | `page.tag` / `page.tags` |

**导航菜单配置（`nav.menu`）**：

```yaml
nav:
  menu:
    首页: /
    文章:
      学园档案室: /archives/ || fas fa-folder-closed
      档案分类处: /categories/ || fas fa-clone
      档案标签: /tags/ || fas fa-tags
    关于学园:
      关于: /about/ || fas fa-user
```

- 修改菜单文字：直接改 `nav.menu` 的键名；多个菜单项格式为 `名称: 链接 || 图标类`。
- 修改页面默认文案：编辑 `languages/zh-CN.yml`（以及兜底 `languages/default.yml`）中的 `page.archives` / `page.category` / `page.categories` / `page.tag` / `page.tags`。
- `en.yml`、`zh-TW.yml`、`es.yml` 保留各自语言翻译，不使用上述学园命名。
- 路由不变：仍为 `/archives/`、`/categories/`、`/tags/` 与 `/about/`。
- `home.archives`（首页分类栏中的“全部文章”入口）与 `tooltip.*` 提示文案为独立文案键，可单独按需修改。

### 3.8 品牌与署名

以下内容属于模板 / 文案层面的默认配置，没有单独开关，按需修改对应位置即可：

| 项目 | 位置 | 默认表现 |
| --- | --- | --- |
| 默认站点名 | 主题 `_config.yml` → `site.name`、`scripts/event/merge_config.js` | `St Freya`（`class: text`） |
| 页脚主题署名 | `layout/includes/footer.pug` 的 `themeRepoUrl` / `upstreamRepoUrl` | `Theme by St Freya` 指向本 Fork，并保留 `Based on Solitude` 上游链接 |
| 浏览器控制台品牌 | `layout/includes/inject/head.pug` | 输出 St Freya 标识 |
| CLI 启动字符画 | `scripts/event/welcome.js` | St Freya ASCII 字符画与仓库链接 |
| 包信息 | `package.json` → `name` / `description` / `modifiedBy` | `hexo-theme-st-freya` |
| 文章页头图背景 | `layout/includes/header.pug` + `source/css/_post/meta.styl` | 自动使用当前文章封面做模糊暗化背景；无封面回退主题色 |

> 页脚署名与上游归属请遵循 `LICENSE` 与 `MODIFICATION_SCOPE.md`，不要删除上游版权与来源说明。

---

## 4. 综合配置示例

以下为常用新增项的组合示例（按需删减）：

```yaml
site:
  name:
    class: text
    custom: 圣芙蕾雅学园

nav:
  menu:
    首页: /
    文章:
      学园档案室: /archives/ || fas fa-folder-closed
      档案分类处: /categories/ || fas fa-clone
      档案标签: /tags/ || fas fa-tags
    关于学园:
      关于: /about/ || fas fa-user

theme_color:
  dark: "#ffc848"
  light: "#425AEF"
  nav_hover_text:
    dark: "#1b1c20"
    light: "#ffffff"

index_post_list:
  direction: column
  column: 2
  cover: both
  cover_adapt: true

aside:
  my_card:
    background: /img/card-info-bg.webp

background:
  enable: true
  image: /img/site-bg-demo.webp
  dark_image:
  size: cover
  position: center
  fixed: true
  overlay: 0.25
  glass_blur: 18
  glass_opacity: 0.5
  mobile_enable: true

footer:
  extra:
    enable: true
    badge:
      enable: true
      image: /img/your-badge.webp
      url: https://example.com/
      alt: 圣芙蕾雅学园
    runtime:
      enable: true
      start: 2026-01-21 21:20:00
      prefix: 本站已运行
    visitors:
      enable: true
      image: https://example.com/visitors.svg
      url:
      alt: 访客计数

footer-extends:
  - name: 圣芙蕾雅学园
    image: /img/your-badge.webp
    url: https://example.com/
    alt: 圣芙蕾雅学园
    direction: left
    width: 200
    height: 40
  - name: 友链徽章
    image: /img/friend-badge.webp
    url: https://example.org/
    direction: right
    height: 32
```

---

## 5. 构建与排错

- **`hexo-wordcount` 缺失**：站点主题配置开启 `wordcount: true` 时，本地需安装 `hexo-wordcount` 插件，否则生成会报 `totalcount is not a function` / `wordcount is not a function`；临时可在配置中设为 `wordcount: false`。
- **配置未生效**：修改配置后执行 `hexo clean && hexo generate`；若新增或修改了 `scripts/helper/footer_extends.js` 等脚本文件，请重启 `hexo server`。注意站点根目录的 `_config.<theme>.yml` 文件名必须与站点 `_config.yml` 中的 `theme` 名称一致。
- **空节点排查**：`#st-footer`、`.comment-barrage`、`.footer-extra`、`.footer-extends` 都只在有有效配置时输出；若页面仍出现空白区域，优先检查对应 `enable` 与必填图片字段。
