# Changelog

All notable changes made to **St Freya** (based on `hexo-theme-solitude`).

- Upstream project: https://github.com/everfu/hexo-theme-solitude
- Original copyright: `Copyright 2024 - Present everfu`
- Fork maintainer: YueXia-DeLiSha
- Fork repository: https://github.com/YueXia-DeLiSha/hexo-theme-St-Freya

> 本文件列出本 Fork 相对上游 `hexo-theme-solitude` 的全部修改文件。
> 修改过的原文件均已在文件头部（`package.json` 使用 `modifiedBy` 字段）加入 `Modified by YueXia-DeLiSha` 标记。

---

## 4.2.0 (2026-12-30)

> 记录分类：新增功能 / 修复问题 / 默认配置与命名调整 / 文档与记录 / 站点侧主题配置（不入主题仓库）。

### 新增功能

#### 页脚扩展图片链接（`footer-extends`）

| 文件 | 修改内容 |
| --- | --- |
| `layout/includes/footer.pug` | 新增 `footerExtendsList()` mixin：在版权栏上方、`footer.extra` 之前渲染 `.footer-extends`，按 `direction` 分左右两组输出图片链接 |
| `source/css/_layout/footer.styl` | 新增 `.footer-extends*` 样式：桌面端左右分组对齐、移动端（≤ 768px）堆叠居中、组内换行、图片默认高 30px |
| `scripts/helper/footer_extends.js` | 新增 `footer_extends()` 辅助函数：清洗字段、规范化 `width` / `height`、处理后缀默认值与左右分组 |
| `_config.yml` | 新增顶层 `footer-extends` 配置说明与示例（默认全部注释，不启用） |
| `scripts/event/merge_config.js` | 补充 `footer-extends` 默认空数组 |

### 修复问题

#### 移动端页脚白条（`#footer` / `#footer-bar` 白色边框线）

| 文件 | 修改内容 |
| --- | --- |
| `source/css/_layout/site-background.styl` | `body.has-site-bg` 下两处白色边框线全部移除：`#footer` 的 `border-top`（`1px solid rgba(255, 255, 255, 0.45)` 白色描边）改为 `none`；`#footer #footer-bar` 在 `background transparent` 外补充 `border-top none`（其浅色模式 `--style-border-always` 为 `1px solid #e3e8f7`）。启用网站背景时毛玻璃页脚不再出现横贯页面的白条 |

排查与验证：

- 线上站点移动端 390×844 视口：`footer.extra` 仅启用运行时间（`footerImages` 为空），`#footer-bar` 顶部位于 y=711px，计算样式 `border-top: 1px solid rgb(227, 232, 247)`，截图像素采样与计算值一致；注入 `#footer-bar { border-top: none !important; }` 后该亮线消失。
- 本地 706×650 视口（默认配置仅启用 `#footer-bar`）：首轮修复移除 `#footer-bar` 边框后，页脚顶部首行仍为 `rgb(208, 198, 227)`（`#footer` 白色描边叠加色），玻璃底色为 `rgb(169, 151, 205)`；在 `#footer` 同时改为 `border-top none` 后，顶部边界首行变为 `rgb(169, 152, 205)`，与玻璃底色一致，截图中白条消失。
- 两处均与 `footer.extra` 图片、`footer-extends`、横向溢出无关；此前记录的“`site-bg-mobile-off` 隐藏背景图后页脚玻璃变白带”属于另一条独立现象，不是本次用户截图中的白条。

#### 移动端顶部分类栏与胶囊按钮样式（“栏透明 + 按钮毛玻璃”）

| 文件 | 修改内容 |
| --- | --- |
| `source/css/_page/_home/category-bar.styl` | ≤768px 下 `.home-category-bar` 的 `background` 由 `var(--efu-background)`（浅色模式呈纯色白条）改为 `transparent`，分类栏本身保持透明 |
| `source/css/_layout/site-background.styl` | 新增 `body.has-site-bg:not(.site-bg-mobile-off)` 且 ≤768px 时的毛玻璃规则：仅为未选中胶囊按钮 `.category-bar-item:not(.select) a:not(:hover)` 应用 `background var(--site-glass-bg)`、`border-color var(--site-glass-border)`、`backdrop-filter blur(...) saturate(140%)`；不为整条 `.home-category-bar` 添加毛玻璃背景；选中态保留主题色 |

- 桌面端（> 768px）分类栏样式保持不变；`site-bg-mobile-off` 或未启用背景时分类栏透明显示页面底色，胶囊按钮保持原有白底 / 主题色选中样式。
- 验证：本地 400×561 移动视口下 `.home-category-bar` 计算样式为 `background: rgba(0, 0, 0, 0); backdrop-filter: none`，未选中胶囊按钮为 `rgba(255, 255, 255, 0.5)` + `blur(18px) saturate(1.4)` + `1px solid rgba(255, 255, 255, 0.45)` 边框，选中按钮仍为主题蓝；截图中长条毛玻璃已消失，仅保留独立毛玻璃胶囊。

### 默认配置与命名调整

#### 学园风格默认中文命名

| 文件 | 修改内容 |
| --- | --- |
| `languages/zh-CN.yml` | 默认文案调整：`page.archives` 文章 → 学园档案室；`page.category` / `page.categories` 分类 / 全部分类 → 档案分类处；`page.tag` / `page.tags` 标签 / 全部标签 → 档案标签；文件头添加 `Modified by YueXia-DeLiSha` |
| `languages/default.yml` | 与 `zh-CN.yml` 同步（默认兜底语言文件）；文件头添加修改标记 |
| `_config.yml` | 导航菜单注释示例同步为：学园档案室 / 档案分类处 / 档案标签 / 关于学园 |

- `en.yml`、`zh-TW.yml`、`es.yml` 保持各自语言翻译不变。

### 文档与记录

| 文件 | 修改内容 |
| --- | --- |
| `docs/features.md` | **新增**《圣芙蕾雅主题（St Freya）功能配置说明》：只说明新增功能怎么配置（功能总览、配置项、默认值、示例、综合配置、构建排错）；不记录修改过程、排查过程或变更历史 |
| `docs/cover-adapt.md` | 架构与实现说明同步：可自定义项总览补充导航悬停文字色与学园默认命名；第 18 节 `footer-extends`；12.3 节补充移动端分类栏 / 胶囊按钮毛玻璃范围与降级；第 19 节变更记录更新为简要索引（完整修改记录以本 `CHANGELOG.md` 为准） |
| `README.md`、`README_en-US.md`、`README_es-ES.md`、`README_zh-Hant.md` | 添加中文主题名“**圣芙蕾雅主题**”（St Freya）；中文 README 将特性拆分为“相较于原主题新增功能”对照表（封面方向自适应、背景与毛玻璃及手机端开关、移动端分类栏毛玻璃、信息卡背景、导航悬停文字色、页脚扩展信息、`footer-extends`、学园风格中文命名、文章页头图背景、品牌署名）与“原主题已有功能”；英文 / 西文 / 繁体 README 同步中文名并区分新增与继承功能；安装步骤补充 `docs/features.md` 入口 |
| `NOTICE.md` | 标题补充中文名“圣芙蕾雅主题”；修改说明补充页脚扩展图片链接、`footer.extra`、学园风格默认命名与功能配置说明文档 |
| `package.json` | 打包 `files` 白名单加入 `docs/features.md`（避免发布包遗漏功能配置说明）；`description` 更新为 `圣芙蕾雅主题 (St Freya) - A Hexo theme based on Solitude.` |
| 文档与模板脱敏 | 清理 `CHANGELOG.md`、`docs/cover-adapt.md`、`docs/features.md`、`MODIFICATION_SCOPE.md` 中的本地目录名、本地测试地址与个人站点域名；`.github/ISSUE_TEMPLATE/bug_report.yml` 中示例的本机绝对路径替换为通用占位路径 `E:\your-blog` |
| `_config.yml` | 头部注释补充 St Freya 作者、仓库地址与 `# Hexo Theme Solitude:` 信息行，不改变任何配置项 |
| `CHANGELOG.md` | 本文件：按“新增功能 / 修复问题 / 默认配置与命名调整 / 文档与记录 / 站点侧主题配置”分类记录本次全部修改 |

### 站点侧主题配置（不入主题仓库）

- `_config.st-freya.yml`：
  - `nav.menu`：`归档` → `学园档案室`、`分类` → `档案分类处`、`标签` → `档案标签`、`我的` → `关于学园`（子项 `关于` 保持不变）
  - 新增 `footer-extends` 配置模板（默认全部注释，不启用）


---

## 4.1.0 (2026-12-27)

### 修复问题

| 文件 | 修改内容 |
| --- | --- |
| `layout/includes/header.pug` | 文章页 `#page-header` 输出 `--post-bg-cover` 变量，传入当前文章封面地址 |
| `source/css/_post/meta.styl` | `#page-header.post-bg::before` 使用文章封面生成模糊暗化背景，替代大面积纯主题色块；移动端头图铺满并改用黑色渐变遮罩；标题区增加轻微文字阴影；无封面文章卡片内的 `#post #post-info` 去掉主题色背景并改用卡片内文字色，移动端保持左对齐 |
| `layout/includes/footer.pug` | 新增 `footer.extra` 组件（站点徽标、运行时间、访客统计图），渲染在 `#footer-bar` 上方；运行时间脚本支持 Pjax 刷新；`#st-footer` / `.comment-barrage` / `.footer-bar-right` 仅在启用时输出，消除空节点占位 |
| `source/css/_layout/footer.styl` | 新增 `.footer-extra*` 样式：左右分布、移动端纵向堆叠、访客统计图浅色底衬 |
| `source/css/_layout/site-background.styl` | 启用站点背景时，`#footer` 复用毛玻璃底色且 `#footer-bar` 透明，消除纯色大页脚 |
| `_config.yml` | 新增 `footer.extra` 默认配置与说明 |
| `scripts/event/merge_config.js` | 补充 `footer.extra` 默认值 |
| `docs/cover-adapt.md` | 新增第 17 节“文章头图背景与页脚扩展信息”，更新可自定义项总览与变更记录 |
| `layout/includes/layout.pug` | 读取 `background.mobile_enable`，为 `false` 时在 `<body>` 添加 `site-bg-mobile-off` 类 |
| `source/css/_layout/site-background.styl` | 新增手机端隐藏背景图规则（≤ 768px，浅色 / 深色模式均生效），回退主题背景色 |
| `_config.yml`、`scripts/event/merge_config.js` | 在 `background` 下新增 `mobile_enable: true` 配置项与默认值 |

站点侧主题配置（不入主题仓库）：

- 新增 `footer.extra`：站点徽标、运行时间（`start` 与 `prefix` 由站点自行填写）、访客统计图（图片地址由站点自行填写）
- 删除 `extends.body` 中原来的访客统计 `<div>`、徽标 `<div>` 与运行时间 `<script>` 三段注入

---

## 2026-12-26

### 修改的原文件（已添加修改标记）

| 文件 | 修改内容 |
| --- | --- |
| `_config.yml` | 新增封面方向自适应配置 `index_post_list.cover_adapt`；新增信息卡背景 `aside.my_card.background`；新增网站背景与毛玻璃配置段 `background`；品牌默认名改为 St Freya |
| `layout/includes/footer.pug` | 页脚主题署名改为 St Freya 并链接本 Fork；新增 `Based on Solitude` 上游链接 |
| `layout/includes/head/config.pug` | 向 `feature_modules` 暴露 `cover_adapt` 开关 |
| `layout/includes/inject/head.pug` | 浏览器控制台主题名称由 Solitude 改为 St Freya |
| `layout/includes/layout.pug` | 读取 `background` 配置，输出 `--site-bg-*` / `--site-glass-*` CSS 变量；为 `<body>` 添加 `has-site-bg` 类 |
| `layout/includes/widgets/aside/asideInfoCard.pug` | 支持 `aside.my_card.background` 自定义背景图（添加 `.card-info--custom-bg` 与 `--card-info-bg`）；移除信息卡内头像与贴纸节点 |
| `layout/includes/widgets/home/postList.pug` | 文章列表卡片增加 `data-cover-adapt` 标记 |
| `layout/includes/widgets/post/postMeta.pug` | 文章页封面卡片增加 `data-cover-adapt` 标记 |
| `package.json` | 包名改为 `hexo-theme-st-freya`；描述为 St Freya；更新 repository/homepage/bugs/author/contributors/keywords；`files` 白名单加入声明文档与 `CHANGELOG.md` 并移除 `docs/brand/generation-prompts.json`；增加 `modifiedBy` 字段 |
| `package-lock.json` | 根包名同步为 `hexo-theme-st-freya` |
| `scripts/event/cdn.js` | 内部 CDN 包名改为 `hexo-theme-st-freya` |
| `scripts/event/merge_config.js` | 补充 `cover_adapt`、`background` 默认配置；默认品牌与文案改为 St Freya |
| `scripts/event/welcome.js` | CLI 启动字符画重绘为 St Freya；标题改为 `Hexo Theme - St Freya`；增加本 Fork GitHub 链接并保留下方 `Based on Solitude` 链接 |
| `source/css/_layout/aside.styl` | 信息卡自定义背景图渐变遮罩、状态标签可读性优化 |
| `source/css/_layout/recent-post.styl` | 封面方向自适应样式：竖屏/方形卡片排版与统一卡片高度变量 `--cover-card-height` |
| `source/css/_post/meta.styl` | 文章页封面卡片按实际宽高比展示样式 |
| `source/js/main.js` | 按特性开关动态加载 `cover-adapt.js`，在 `Solitude.refresh()` 中调用 `initCoverAdapt()` |
| `README.md`、`README_en-US.md`、`README_es-ES.md`、`README_zh-Hant.md` | 全面改写为 St Freya 的 README：标题、简介、徽章、安装步骤、特性、版权与来源章节；保留“基于 Solitude（Apache-2.0）”说明与上游署名；文件头添加修改标记 |
| `docs/shared-assets.md` | 更新品牌素材说明，移除已删除的提示词文档引用；添加修改标记 |
| `docs/shared-assets.json` | 清理已删除的 `img/demo` 与 `docs/brand` 条目，更新已替换图片的 SHA-256 哈希 |
| `source/img/logo.png`、`default_avatar.avif`、`default.avif`、`404.avif`、`error_load.avif`、`source/img/pwa/*`、`source/img/brand/*` | 图片二进制内容替换为 `sfly.png`（保留原文件名/尺寸/格式；二进制文件无法添加头部注释，统一在本 CHANGELOG 与 `NOTICE.md` 记录） |

### 新增文件

| 文件 | 说明 |
| --- | --- |
| `source/js/cover-adapt.js` | 封面方向识别模块：宽高比分类、缓存、懒加载占位图过滤、Pjax 生命周期监听 |
| `source/css/_layout/site-background.styl` | 网站背景绘制与毛玻璃样式（文章卡片、侧边栏卡片、归档面板、文章页 `#post`） |
| `source/img/card-info-bg.webp` | 默认信息卡背景演示图（米哈游官方宣传图，版权归米哈游所有，仅作演示） |
| `source/img/site-bg-demo.webp` | 自动生成的网站背景演示占位图，画面文字 `1920 x 1080` |
| `docs/cover-adapt.md` | 架构与配置说明文档（封面自适应、网站背景与毛玻璃、信息卡、导航页面名称、品牌字符画、可自定义项总览） |
| `MODIFICATION_SCOPE.md` | Apache-2.0 修改许可范围说明与附加非商业声明摘要 |
| `NON_COMMERCIAL_NOTICE.md` | 附加非商业使用声明、米哈游元素与演示图片版权声明 |
| `NOTICE.md` | 归属与修改声明（St Freya / Based on Solitude / Apache-2.0） |
| `CHANGELOG.md` | 本文件：修改文件总清单 |

### 图片与版权声明相关调整

- 不再封装本地测试目录图片；网站背景改为自动生成的 `1920 x 1080` 占位演示图
- 仅保留信息卡演示图 `source/img/card-info-bg.webp`（米哈游官方宣传图，版权归米哈游所有）
- 声明“演示用的画师图片均为画师本人所有”“米哈游相关元素（含官方宣传图）版权归米哈游所有”
- 非商业附加声明仅限定于作者新增/修改部分，不限制上游原作品在 Apache-2.0 下的权利

### 移除演示图片 / 演示文章

- 删除主题内上游演示图片目录 `source/img/demo/`（保留必需默认图并迁移到 `source/img/`）
  - `source/img/card-info-bg.webp`（默认信息卡背景图）
  - `source/img/site-bg-demo.webp`（自动生成的 1920 x 1080 网站背景占位图）
- 同步清理 `docs/shared-assets.json` 中指向已删除 `img/demo/` 资源的条目
- 站点侧演示文章与占位封面图已移除（不属于主题仓库打包内容）
  - `source/_posts/cover-*.md`（59 篇演示文章）
  - `source/images/placeholder-covers/`（59 张生成占位封面）

### 发布为 `hexo-theme-St-Freya` 适配与发布前清理

- `package.json`：`name` 改为 `hexo-theme-st-freya`（npm 要求小写）；更新 `repository`、`homepage`、`bugs`、`author`、`contributors`、`keywords`；`files` 白名单移除已删除的 `docs/brand/generation-prompts.json`；增加 `modifiedBy`
- `package-lock.json`：根包名同步为 `hexo-theme-st-freya`
- `scripts/event/cdn.js`：内部 CDN 包名同步为 `hexo-theme-st-freya`
- `README.md`、`README_en-US.md`、`README_es-ES.md`、`README_zh-Hant.md`：图片 `alt` 文案改为 St Freya，新增“基于 Solitude（Apache-2.0）”说明，文件头添加修改标记
- 删除 `docs/brand/` 下的预览截图 `about-desktop.png`、`home-desktop.png`、`reward-mobile.png` 以及 `generation-prompts.json`
- `docs/shared-assets.json` / `docs/shared-assets.md`：移除已删除 `docs/brand` 与 `img/demo` 相关条目，更新说明
- 版权声明更新：`card-info-bg.webp` 明确为米哈游官方宣传图（版权归米哈游所有）；`sfly.png` 明确为 Fork 作者提供的 AI 生成原创素材

### 统一替换为 `sfly.png`

- 将 `source/img/sfly.png` 作为默认视觉素材，替换以下图片（保持原文件名、尺寸与文件格式，按比例居中填充）：
  - `source/img/logo.png`（站点图标 / 默认作者头像 / favicon / README Logo）
  - `source/img/default_avatar.avif`（默认用户头像）
  - `source/img/404.avif`（404 页面插图）
  - `source/img/error_load.avif`（图片加载失败兜底图）
  - `source/img/brand/paper-plane-badge.webp`
  - `source/img/brand/reward-paper.webp`
  - `source/img/brand/creative-space.webp`
  - `source/img/brand/solitude-banner.webp`
  - `source/img/pwa/favicon.png`（PWA / mask / apple-touch / bookmark 图标）
  - `source/img/pwa/favicon_32.png`、`source/img/pwa/favicon_16.png`
  - `source/img/default.avif`（默认文章封面，原图为 SOLITUDE 字样与 Logo 品牌图）
- 同步更新 `docs/shared-assets.json` 中对应资源的 SHA-256 哈希

### 未纳入主题仓库的站点侧文件

站点根目录下的 Hexo 环境文件（如站点 `_config.yml`、`package.json`、示例文章与测试图片）属于本地运行环境，不属于主题仓库打包内容，因此不列入本 CHANGELOG 的主题文件清单。
