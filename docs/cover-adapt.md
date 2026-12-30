# 圣芙蕾雅主题（St Freya）——架构与配置说明

> 所属项目：圣芙蕾雅主题（St Freya）（基于 `hexo-theme-solitude`）
> 主要功能：文章封面方向自适应、网站背景与毛玻璃、信息卡背景、导航页面名称、品牌与 CLI 字符画、页脚扩展信息与页脚扩展图片链接、学园风格默认中文命名
> 文档日期：2026-12-30（初版 2026-12-26）
> 文档性质：开发架构说明与可配置项速查，供后续二次开发、扩展和维护使用
>
> 第 1–11 章为「文章封面横屏 / 竖屏自适应」功能的完整架构说明；第 12–16 章为后续新增的网站外观定制、导航提示与品牌改名说明；第 17–18 章为文章头图背景、`footer.extra` 与 `footer-extends`；第 19 章为变更记录（完整修改清单见 [`CHANGELOG.md`](../CHANGELOG.md)）。面向使用者的完整功能配置说明见 [`docs/features.md`](./features.md)。

---

## 1. 功能概述

文章封面可能来自不同尺寸、不同比例的图片：横屏壁纸、竖屏海报、方形插画等。主题原有实现将所有封面统一放入固定尺寸的容器，并使用 `object-fit: cover` 裁切，竖屏封面会被横幅严重裁切。

本功能在**不改变原有横屏排版**的前提下，根据封面图片的真实宽高比，自动完成：

| 封面类型 | 判定条件 | 列表卡片排版 | 文章页封面卡片 |
| --- | --- | --- | --- |
| 横屏 `landscape` | `width / height > 1.08` | 保持原有横幅 / 侧栏排版 | 保持原宽度 300px，按实际比例展示 |
| 竖屏 `portrait` | `width / height < 0.92` | 自动切换为左图右文的紧凑卡片，封面按竖版比例展示 | 高度 320px，宽度按比例自适应 |
| 方形 `square` | `0.92 ≤ width / height ≤ 1.08` | 左图右文的紧凑卡片，封面为 1:1 | 保持 300px 宽度的方形卡片 |

适配范围：

- 首页 / 分类页 / 标签页的文章列表卡片（`.recent-post-item`）
- 文章详情页右侧封面卡片（`.post-cover-aside`）
- 覆盖 `index_post_list.direction: column / row`、`column: 2 / 3`、桌面端 / 移动端
- 兼容 Pjax 局部刷新与主题懒加载（LazyLoad）

---

## 2. 设计目标与边界

### 2.1 设计目标

1. **自动化**：无需在文章 Front-matter 中手动填写封面方向或宽高，根据图片真实尺寸自动判定。
2. **通用性**：同时支持本地图片与远程图片（不依赖构建期读取图片文件）。
3. **解耦**：模板、行为逻辑、样式、配置、装配代码各自独立，任何一层可单独替换或关闭。
4. **可降级**：功能关闭或 JavaScript 不可用时，页面保持主题原有排版，不破坏内容可读性。
5. **可扩展**：新增方向或新增需要适配的页面时，不需要重写整个模块。

### 2.2 不在本功能范围内

- 构建期图片压缩、裁切、生成缩略图
- 根据封面主色调整主题色（已有独立功能 `covercolor`）
- 归档页时间线缩略图、侧栏最新文章缩略图等非文章卡片封面场景（如需要可按第 8 节接入）
- 文章封面以外的图片（正文图片、友链头像等）

---

## 3. 总体架构

功能按**数据标记层 → 行为逻辑层 → 样式表现层**分离，配置与装配代码只负责开关和加载：

```mermaid
flowchart LR
    A["配置层<br/>_config.yml / merge_config.js"] --> B["装配层<br/>head/config.pug → feature_modules<br/>main.js 动态 import"]
    B --> C["行为层<br/>source/js/cover-adapt.js"]
    D["模板层（Pug）<br/>data-cover-adapt 挂载点"] -->|提供容器与 img| C
    C -->|写入 data-cover-orientation<br/>与 --cover-ratio| E["样式表现层（Stylus）<br/>recent-post.styl / meta.styl"]
    D --> E
    C -->|读取 naturalWidth / naturalHeight| F["浏览器图片资源<br/>本地 / 远程 / 懒加载"]
```

核心原则：

- **模板不判定方向**：Pug 只输出稳定的挂载标记 `data-cover-adapt`，不计算、不猜测封面比例。
- **行为层不写布局**：JavaScript 只负责识别方向、缓存结果、把方向与比例写入 DOM 数据属性与 CSS 变量，不直接修改宽高、间距、排列方式等样式。
- **样式层不探测图片**：CSS 只根据 `data-cover-orientation` 和 `--cover-ratio` 响应式地排版，不关心图片从哪里来、何时加载完成。
- **装配层不实现功能**：`main.js` 只根据特性开关按需 `import()`，不包含任何封面识别或排版逻辑。
- **配置层统一切换**：一个配置项即可完全关闭功能，关闭后不加载模块、不注册监听。

---

## 4. 模块职责与文件清单

| 分层 | 文件 | 职责 | 对外依赖 / 输出 |
| --- | --- | --- | --- |
| 配置 | `_config.yml` | 提供 `index_post_list.cover_adapt: true` 开关 | 主题配置项 |
| 配置 | `scripts/event/merge_config.js` | 为缺省配置补充 `cover_adapt: true` | 主题默认值 |
| 装配 | `layout/includes/head/config.pug` | 将开关写入前端配置 `feature_modules.cover_adapt` | 前端可读布尔值 |
| 装配 | `source/js/main.js` | 按 `features.cover_adapt` 动态加载 `cover-adapt.js`，在 `Solitude.refresh()` 中调用初始化 | 调用 `initCoverAdapt()` |
| 模板 | `layout/includes/widgets/home/postList.pug` | 为 `.recent-post-item` 添加 `data-cover-adapt=""` | DOM 挂载点 |
| 模板 | `layout/includes/widgets/post/postMeta.pug` | 为 `.post-cover-aside` 添加 `data-cover-adapt=""` | DOM 挂载点 |
| 行为 | `source/js/cover-adapt.js` | 扫描容器、识别方向、维护内存缓存、监听图片加载、写入 DOM 状态 | 导出 `classifyCover()`、`initCoverAdapt()` |
| 样式 | `source/css/_layout/recent-post.styl` | 列表卡片方向自适应排版规则 | 选择器 + CSS 变量 |
| 样式 | `source/css/_post/meta.styl` | 文章页右侧封面卡片按比例展示 | 选择器 + CSS 变量 |

> 依赖方向是单向的：配置 / 模板 / 样式均不知道 `cover-adapt.js` 的内部实现，`cover-adapt.js` 也不包含任何具体卡片布局样式。

---

## 5. 接口与契约

### 5.1 HTML 标记契约

所有需要参与封面自适应的容器必须带有 `data-cover-adapt` 属性，容器内包含封面图片：

```pug
//- 文章列表卡片
.recent-post-item(data-solitude-action="navigateTo" data-solitude-url=url_for(post.path) data-cover-adapt="")

//- 文章页右侧封面
.post-cover-aside(data-cover-adapt="")
```

行为层按以下选择器工作：

| 选择器 | 说明 |
| --- | --- |
| `[data-cover-adapt]` | 可适配容器 |
| `.post_bg, .post-cover-aside-img` | 容器内封面图片；未命中时回退到容器内第一个 `img` |

行为层写入 DOM 的状态：

| 属性 / 变量 | 取值 | 写入方 | 消费方 |
| --- | --- | --- | --- |
| `data-cover-orientation` | `landscape` / `portrait` / `square` | `cover-adapt.js` | Stylus 选择器 |
| `--cover-ratio` | 经过裁剪的展示宽高比数值字符串，如 `0.6667` | `cover-adapt.js` | `aspect-ratio: var(--cover-ratio, ...)` |

### 5.2 JavaScript 模块契约

文件：`source/js/cover-adapt.js`

```js
// 纯分类函数：输入图片原始宽高，输出方向或 null
export const classifyCover = (width, height) => "landscape" | "portrait" | "square" | null;

// 页面级初始化：由 main.js 每次刷新页面时调用
export const initCoverAdapt = () => void;
```

内部约定：

- **分类阈值**：`SQUARE_TOLERANCE = 0.08`
  - `|ratio - 1| ≤ 0.08` → `square`
  - `ratio < 1` → `portrait`
  - 其余 → `landscape`
- **展示比例裁剪** `getDisplayRatio(orientation, ratio)`：
  - `portrait`：限制在 `[0.55, 0.85]`，避免极端长图把卡片撑得过高
  - `square`：固定为 `1`
  - `landscape`：限制在 `[1, 2.4]`
- **内存缓存**：`Map<图片 URL, { orientation, ratio }>`，以 `currentSrc / src` 与 `data-lazy-src` 作为键；Pjax 切换页面时模块不重新加载，缓存可复用并减少布局跳动。
- **占位图过滤**：懒加载开启时，通过 `Solitude.config.lazyload.placeholder` 识别并跳过占位图尺寸，避免用占位图误判方向。
- **图片加载监听**：通过 `lifecycle.listen(document, "load", handler, true)` 使用捕获阶段监听所有图片加载（`load` 不冒泡），在真实图片加载完成后重新识别。
- **生命周期**：监听器由 `lifecycle` 统一管理，`Solitude.refresh()` 中的 `lifecycle.disposePage()` 会自动清理，避免 Pjax 多次切换后重复绑定。
- **状态幂等**：同一容器重复处理只覆盖相同的 `data-cover-orientation` 与 `--cover-ratio`，不会累积副作用。

### 5.3 CSS 契约

列表卡片（`recent-post.styl`）：

```stylus
// 竖屏 / 方形卡片：与横屏卡片共用统一高度，封面宽度由高度与比例的乘积决定
.recent-post-item[data-cover-orientation="portrait"],
.recent-post-item[data-cover-orientation="square"]
  --cover-card-height 222px
  display flex
  flex-direction row
  align-items center
  height var(--cover-card-height)

  .post_cover
    flex 0 0 auto
    width calc(var(--cover-card-height) * var(--cover-ratio, 0.75))
    max-width 56%
    height 100%
    align-self stretch
```

统一高度由 CSS 变量 `--cover-card-height` 管理，覆盖规则：

| 场景 | `--cover-card-height` | 横屏卡片处理 |
| --- | --- | --- |
| 默认（`row` 模式 / 769–1299px 的 `column` 模式） | `222px` | 横屏原有高度即 222px，直接对齐 |
| `direction: column` 且 `column: 2 / 3`，宽度 ≥ 1300px | `392px` | 横屏卡片固定 `height: 392px`，信息区 `flex: 1 1 auto` 填充剩余高度 |
| 宽度 ≤ 768px | `332px` | 横屏卡片改为纵向 flex 并固定 `height: 332px`，封面区固定 `170px` |

要点：

- 竖屏 / 方形卡片的封面高度始终为卡片内容区高度（`height: 100%`），宽度按 `高度 × 展示比例` 计算，并限制最大宽度不超过卡片的 `56%`，避免挤压文字区。
- 同一行内无论封面方向如何，卡片高度保持一致，行与行之间不会因为个别竖屏封面出现高度差或错位。
- 卡片高度变化使用 `--cover-card-height` 统一控制，后续调整某一布局的卡片高度只需修改对应上下文的变量值。

文章页封面卡片（`meta.styl`）：

```stylus
.post
  .post-cover-aside[data-cover-orientation]
    aspect-ratio var(--cover-ratio, 1.7778)

  .post-cover-aside[data-cover-orientation="portrait"]
    width auto
    height 320px
```

关键点：

- 横屏卡片沿用主题原有内部结构，仅在统一高度场景固定卡片高度并让信息区自适应填充，不改变横屏封面的展示方式。
- 竖屏 / 方形的识别结果只决定是否命中 `[data-cover-orientation="portrait"]` 或 `[data-cover-orientation="square"]` 选择器。
- 具体展示比例由 CSS 变量 `--cover-ratio` 驱动，卡片统一高度由 `--cover-card-height` 驱动，JS 不写入任何像素宽高或布局属性。
- 在 `column` 多列网格下，使用 `#recent-posts > .recent-post-item[data-cover-orientation=...]` 提高优先级以覆盖原有的 `flex-direction: column`。
- 移动端横屏卡片统一改为纵向 flex 并使用固定高度，确保与竖屏 / 方形卡片高度一致。

### 5.4 配置契约

主题配置（`_config.yml`）：

```yaml
index_post_list:
  direction: column # row / column
  column: 2 # 2: 2 columns 3: 3 columns
  cover: both
  # Automatically adapt the card layout to the cover orientation (landscape / portrait / square)
  # 封面方向自适应：根据封面实际宽高比自动切换横屏 / 竖屏 / 方形排版
  cover_adapt: true
```

前端配置（`layout/includes/head/config.pug` 输出的 `#site-config`）：

```json
{
  "feature_modules": {
    "cover_adapt": true
  }
}
```

约定：

- `cover_adapt` 缺省视为开启：`theme.index_post_list.cover_adapt !== false`，兼容未手动添加该配置项的旧主题配置。
- 设置为 `false` 时：`feature_modules.cover_adapt` 为 `false` → `main.js` 不加载 `cover-adapt.js` → 模板上的 `data-cover-adapt` 保持惰性，不影响原有排版。
- `scripts/event/merge_config.js` 提供默认值 `cover_adapt: true`（注意当前主题的配置合并是顶层浅合并，因此前端读取时必须使用 `!== false` 的容错写法）。

---

## 6. 运行流程

### 6.1 页面首次加载 / Pjax 切换

```mermaid
sequenceDiagram
    participant P as 页面 DOM
    participant M as main.js
    participant C as cover-adapt.js
    participant I as 图片资源
    participant S as CSS

    M->>M: Solitude.refresh() 清理上一页生命周期
    M->>M: loadFeatureModules() 动态 import cover-adapt.js
    M->>C: initCoverAdapt()
    C->>P: 查询所有 [data-cover-adapt]
    C->>C: 命中内存缓存则立即写入 data-cover-orientation / --cover-ratio
    C->>I: 已完成的图片直接读取 naturalWidth / naturalHeight
    C->>C: 注册 document load 捕获监听
    I-->>C: 图片 load 事件
    C->>P: 分类并写入 data-cover-orientation / --cover-ratio
    P->>S: 选择器命中并应用自适应排版
```

步骤拆解：

1. `main.js` 的 `loadFeatureModules()` 根据 `feature_modules.cover_adapt` 动态 `import("./cover-adapt.js")`，将 `initCoverAdapt` 保存为模块级函数引用。
2. `Solitude.refresh()` 在页面初始化数组执行后调用 `initCoverAdapt()`。
3. `initCoverAdapt()` 扫描 `[data-cover-adapt]`：
   - 对每个容器查找封面图；
   - 先尝试用 `currentSrc/src` 与 `data-lazy-src` 查内存缓存，命中则立即应用方向（主要受益于 Pjax 返回已访问页面）；
   - 若图片已加载完成（`image.complete` 且 `naturalWidth > 0`）则直接计算真实方向和比例；
   - 否则等待 `document` 上的 `load` 捕获事件。
4. `updateContainer()` 校验图片尺寸有效且不是懒加载占位图后，执行 `classifyCover()`、`getDisplayRatio()`，写入：
   - `container.dataset.coverOrientation`
   - `container.style.setProperty("--cover-ratio", ...)`
5. 样式层通过属性选择器与 CSS 变量完成排版。

### 6.2 懒加载兼容

主题懒加载开启时（`lazyload.enable: true`），`scripts/filter/lazyload.js` 会把 `<img>` 替换为占位图 + `data-lazy-src` 原图地址：

```html
<img class="post_bg" src="/placeholder.png" data-lazy-src="/images/cover.webp" />
```

处理策略：

1. **跳过占位图**：`isPlaceholder(image)` 对比 `image.currentSrc || image.src` 与 `Solitude.config.lazyload.placeholder`，一致时不进行分类，避免把占位图尺寸当成真实封面。
2. **缓存原图键**：`getImageSources(image)` 同时收集当前地址与 `data-lazy-src`，使 Pjax 返回列表时可以直接根据缓存预置方向。
3. **真实加载后再识别**：LazyLoad 将 `src` 替换为真实地址后触发 `load` 事件，由捕获监听再次调用 `updateContainer()`，此时正常识别。

### 6.3 文章页封面在移动端的处理

原有样式在宽度 ≤ 1200px 时隐藏 `.post-cover-aside`（`display: none`）。自适应规则不改变 `display` 属性，只在其可见时按比例展示，因此移动端行为与主题原有设计一致。

---

## 7. 解耦设计说明

### 7.1 为什么方向识别放在客户端

| 方案 | 问题 |
| --- | --- |
| 在 Pug / Hexo 构建期读取图片尺寸 | 只能可靠处理本地文件，远程封面需要额外下载；构建耗时长；图片更新后需要重新构建 |
| 在文章中手动填写 `cover_orientation` | 增加作者负担，容易与实际图片不一致 |
| **客户端读取 `naturalWidth / naturalHeight`（采用）** | 本地、远程、懒加载图片统一处理；零配置；不增加构建依赖 |

### 7.2 关键解耦点

1. **挂载点与行为解耦**
   - 模板只添加 `data-cover-adapt`，不关心模块何时加载、如何识别。
   - 未来新增列表页面（如自定义文章列表）只需在卡片容器上加 `data-cover-adapt=""`，即可自动获得适配能力。

2. **行为与表现解耦**
   - JS 输出的是语义状态（方向）和比例变量，不写死样式。
   - 新增一种方向的展示方式时，只需修改 / 增加 CSS 选择器，不需要改 JS；例如要改变竖屏卡片宽度，只改 `recent-post.styl`。

3. **装配与实现解耦**
   - `main.js` 只调用统一入口 `initCoverAdapt()`，不感知内部缓存、监听细节。
   - 模块采用动态 `import()`，配置关闭时不会产生额外网络请求与运行开销。

4. **生命周期统一托管**
   - 使用 `core/lifecycle.js` 的 `lifecycle.listen` 注册全局捕获监听，Pjax 切换时由 `lifecycle.disposePage()` 统一释放，避免内存泄漏和重复处理。

5. **缓存与页面渲染分离**
   - 方向缓存是页面模块内的纯内存状态，不写入 localStorage，不污染用户存储，也不会因缓存过期策略产生额外维护成本。

6. **样式作用域收敛**
   - 所有新增选择器都带 `[data-cover-orientation="portrait"]` 或 `[data-cover-orientation="square"]` 前缀，不会影响横屏封面、其他图片或未标记卡片。
   - 横屏封面没有任何新增规则，最大程度保证向后兼容。

---

## 8. 扩展开发指南

### 8.1 新增一种封面方向的排版

1. 在 `cover-adapt.js` 的 `classifyCover()` 中返回新的方向标识（例如 `"panorama"`），并在 `getDisplayRatio()` 中定义比例范围。
2. 在对应样式文件（`recent-post.styl` / `meta.styl`）中新增 `[data-cover-orientation="panorama"]` 规则。
3. 不需要修改 Pug 模板、配置结构或 `main.js`。

### 8.2 让新的页面 / 容器接入

1. 给包含封面图片的卡片容器添加 `data-cover-adapt=""`。
2. 如果封面图片不是 `.post_bg` 或 `.post-cover-aside-img`，要么给图片加上这两个类之一，要么在 `COVER_SELECTOR` 中追加选择器。
3. 在对应样式文件中基于 `[data-cover-orientation="..."]` 编写容器专属规则（建议加页面级父选择器限定作用域）。

### 8.3 调整识别阈值

- 方形判定容差：修改 `SQUARE_TOLERANCE`（当前 `0.08`）。
- 竖屏 / 横屏展示比例限制：修改 `getDisplayRatio()` 中的上下限（当前竖屏 `[0.55, 0.85]`、横屏 `[1, 2.4]`）。
- 这些调整只影响行为层，不影响模板与装配层。

### 8.4 关闭功能

在主题配置中设置：

```yaml
index_post_list:
  cover_adapt: false
```

关闭后：

- `feature_modules.cover_adapt === false`
- `main.js` 不加载 `cover-adapt.js`
- DOM 中不会出现 `data-cover-orientation`，所有新增样式规则均不命中
- 页面回到主题原始排版

### 8.5 可选演进方向

- **减少首屏布局跳动**：当前在图片加载完成后才应用竖屏布局；后续可在构建期通过 Hexo filter 为本地封面预写入 `width` / `height` 或缓存到 `sessionStorage`，首屏前即可确定方向。
- **图片尺寸预扫描**：如需完全消除布局偏移，可增加独立的构建期图片尺寸采集脚本，与当前运行时模块共享同一份方向判定规则（注意远程封面仍需回退到运行时识别）。
- **更多容器类型**：归档时间线、侧栏最新文章等如未来也需要适配，可按 8.2 节接入，无需改动核心逻辑。

---

## 9. 降级与边界情况

| 场景 | 行为 |
| --- | --- |
| JavaScript 加载失败 / 禁用 | 无 `data-cover-orientation`，保持原主题排版 |
| `cover_adapt: false` | 不加载模块，保持原主题排版 |
| 图片加载失败或尺寸为 0 | 不写入方向，保持原布局 |
| 懒加载占位图已加载但真实图未加载 | 跳过占位图，不误判；真实图加载后再分类 |
| 竖屏图片比例极端（如 `0.428`） | 展示比例下限 `0.55`，卡片高度仍与其他方向一致，图片仅左右边缘少量裁切 |
| 较宽竖屏 / 方形图片 | 封面宽度上限 `56%`，超出时由 `object-fit: cover` 轻微裁切，避免文字区过窄 |
| 超宽横屏图片（如 `2.35`） | 列表沿用原横幅高度（与其他卡片统一）；文章页封面卡片展示比例上限 `2.4` |
| Pjax 多次切换页面 | 旧监听通过 `lifecycle` 自动释放；同一 URL 封面复用内存缓存 |
| 同一页面重复初始化 | 幂等写入属性与变量，不产生重复 DOM 节点或重复监听 |

---

## 10. 测试与验收

### 10.1 已验证场景

使用多组横屏、竖屏、方形封面图片与测试文章验证：

- 方向识别：横屏 `landscape`、竖屏 `portrait`、方形 `square` 均正确识别，无漏识别
- 首页多页分页：所有卡片均正确应用方向状态，无控制台错误
- 列表模式：`direction: column`（2 列、3 列）、`direction: row`
- 响应式：桌面端 1440px、中等屏幕 900 / 1200px、移动端 520px
- 卡片高度一致性：桌面端 2 列 / 3 列全部为 `392px`；row 模式及 769–1299px 全部为 `222px`；移动端全部为 `332px`
- 文章页：竖屏与超宽横屏封面均按实际比例正常展示
- 运行机制：Pjax 页面跳转、懒加载（占位图 + `data-lazy-src`）均验证通过

### 10.2 手动验证步骤

1. 启动站点并打开首页。
2. 打开浏览器开发者工具，检查列表卡片：
   - 卡片 `.recent-post-item` 上有 `data-cover-adapt=""`
   - 加载完成后出现 `data-cover-orientation="portrait"` / `"landscape"` / `"square"`
   - 卡片 `style` 中存在 `--cover-ratio` 变量
3. 将主题配置 `cover_adapt` 设为 `false` 并清理重建，确认卡片不再出现 `data-cover-orientation`，排版回到默认样式。
4. 开启 `lazyload.enable: true` 并配置占位图，确认占位图尺寸不会被误判。

---

## 11. 已知限制

1. 首次加载时，方向判断依赖图片加载完成，竖屏卡片可能从默认横幅布局切换为紧凑布局，存在轻微布局跳动（可参考 8.5 节优化）。
2. 极端长竖图会按 `0.55` 的最小展示比例裁剪左右边缘，较宽竖屏 / 方形图受 `max-width: 56%` 限制会有轻微裁切；卡片高度始终保持一致。
3. 卡片高度目前按布局上下文固定为 `392px` / `222px` / `332px`，如修改了标题行数、字体大小或信息区内容，需要同步调整对应上下文的 `--cover-card-height`。
4. 归档页时间线缩略图、侧栏缩略图尚未接入本功能。

---

## 12. 网站背景与毛玻璃模块

### 12.1 模块职责

| 分层 | 文件 | 职责 |
| --- | --- | --- |
| 配置 | `_config.yml` → `background` | 开关、背景图、深色背景图、尺寸、位置、固定方式、遮罩、毛玻璃参数 |
| 装配 | `layout/includes/layout.pug` | 读取配置并生成 `--site-bg-*` / `--site-glass-*` CSS 变量；给 `<body>` 增加 `has-site-bg` 类 |
| 样式 | `source/css/_layout/site-background.styl` | 绘制网站背景，并为被卡片/文章遮挡的区域提供毛玻璃样式 |
| 默认值 | `scripts/event/merge_config.js` → `background` | 配置缺省值 |

数据流：

```text
_config.yml background
  → layout.pug 读取并输出 CSS 变量（挂在 <html style>）+ body.has-site-bg
  → site-background.styl 使用变量绘制背景与毛玻璃
```

### 12.2 配置项

```yaml
background:
  enable: true
  image: /img/site-bg-demo.webp             # 背景图（自动生成的 1920 x 1080 演示占位图；可改为自有图片或远程 URL）
  dark_image:                                    # 深色模式背景图，留空复用 image
  size: cover                                    # cover / contain / auto
  position: center                               # center / top / bottom / left / right 等
  fixed: true                                    # 滚动时背景是否固定
  overlay: 0.25                                  # 背景暗色遮罩（0 - 1）
  glass_blur: 18                                 # 毛玻璃模糊半径（px）
  glass_opacity: 0.5                             # 毛玻璃底色不透明度（0 - 1，越小越透明）
  mobile_enable: true                            # 手机端（≤ 768px）是否显示背景图；false 时隐藏背景并回退主题背景色
```

调参建议：

- 想让背景更清晰、卡片更通透：降低 `glass_opacity`（如 `0.35`–`0.45`），或降低 `overlay`
- 想让毛玻璃更朦胧：增大 `glass_blur`（如 `24`–`30`）
- 想让卡片更实、文字对比度更高：提高 `glass_opacity`（如 `0.7`–`0.85`）
- 关闭网站背景和毛玻璃：`enable: false`，页面恢复主题原有纯色背景
- 只在手机端隐藏背景图：保持 `enable: true`，设置 `mobile_enable: false`（桌面端背景不受影响；模板会在 `<body>` 添加 `site-bg-mobile-off` 类，`site-background.styl` 在 `max-width: 768px` 下将 `background-image` 设为 `none`，毛玻璃卡片样式保持不变）

### 12.3 毛玻璃作用范围与实现

```stylus
// 直接对卡片/面板应用半透明背景 + backdrop-filter
.recent-post-item              // 首页 / 分类 / 标签文章卡片
.card-widget:not(.card-info)   // 侧边栏卡片（信息卡除外，它使用自己的背景图）
.archive-page-shell            // 归档页面板

// 移动端（≤ 768px）顶部分类栏：栏本身透明，仅为胶囊按钮应用毛玻璃
// 仅 body.has-site-bg:not(.site-bg-mobile-off) 时应用
.home-category-bar
  background transparent
  .category-bar-item:not(.select) a:not(:hover)
    background var(--site-glass-bg)
    border-color var(--site-glass-border)
    backdrop-filter blur(var(--site-glass-blur, 18px)) saturate(140%)

// 文章页主体 #post：用伪元素承载毛玻璃
#post
  background transparent
  &::before
    position absolute
    inset 0
    z-index -1
    background var(--site-glass-bg)
    backdrop-filter blur(var(--site-glass-blur, 18px)) saturate(140%)
```

> 文章页 `#post` 不直接在自身上使用 `backdrop-filter`，而是通过 `::before` 伪元素承载，避免 `backdrop-filter` 创建包含块后影响内部 `position: fixed` 的分享工具栏等元素定位。

默认色彩方案：

- 浅色模式：`--site-glass-bg = rgba(255, 255, 255, var(--site-glass-opacity))`
- 深色模式：`--site-glass-bg = rgba(27, 28, 32, var(--site-glass-opacity))`

### 12.4 降级

- `background.enable: false` 或 `image` 为空：`body` 不添加 `has-site-bg`，不渲染背景图与毛玻璃样式
- 手机端隐藏背景图（`mobile_enable: false`，`body.site-bg-mobile-off`）：移动端分类栏不应用毛玻璃，透明显示页面底色
- 不支持 `backdrop-filter` 的浏览器：仍保留半透明底色，仅缺少模糊效果

---

## 13. 侧边栏信息卡（`.card-info`）背景与头像移除

### 13.1 说明

右侧显示用户名/简介/社交图标的区域是 **侧边栏信息卡**，对应配置节点 `aside.my_card`，模板 `layout/includes/widgets/aside/asideInfoCard.pug`，样式 `.card-info`（`source/css/_layout/aside.styl`）。

### 13.2 配置项

```yaml
aside:
  my_card:
    author:
      img: /img/logo.png     # 仍用于其他位置，例如即刻短文头像
      sticker:
    background: /img/card-info-bg.webp
    description: 只有迎风，风筝才能飞得更高。
```

- `background` 为信息卡背景图，默认使用主题内置的 `source/img/card-info-bg.webp`（米哈游官方宣传图，版权归米哈游所有，仅作演示；公开使用请替换）；留空时回退为主题色渐变（蓝紫渐变）
- 配置了 `background` 时，模板会添加 `.card-info--custom-bg` 类并注入 `--card-info-bg` 变量
- 样式中增加上下渐变遮罩：顶部 `rgba(0,0,0,.3)`、中部 `.08`、底部 `rgba(0,0,0,.72)`，保证白色状态标签、用户名、简介在任意背景图上可读
- 状态标签 `.sayhi` 在自定义背景模式下使用半透明深色底 + `backdrop-filter`
- 信息卡内的圆形头像 `.avatar` 与 `.sticker` 已从模板移除，不再遮挡背景图主体；相关 CSS 保留但不再渲染

---

## 14. 固定导航页面名称（`#page-name`）机制

### 14.1 为什么下滑会出现同样的文字

下滑后出现的居中胶囊文字是主题的 **固定导航页面名称提示**（`#page-name` / `#page-name-text`），不是重复渲染。

- 模板：`layout/includes/nav.pug`

```pug
#page-name-mask
    #page-name
        a#page-name-text(...)= title || config.title
```

- 样式：`source/css/_layout/header.styl` 中 `#page-name`、`#page-header.nav-fixed`、`&.nav-visible` 规则
- 行为：`source/js/main.js` 的 `scrollFn()` 在页面下滑时添加 `.nav-fixed`，桌面端（≥900px）导航栏收起菜单，并在中间显示页面名称；上滑时进入 `.nav-visible` 状态隐藏该提示

### 14.2 文本来源

| 页面类型 | 显示文本 | 来源 |
| --- | --- | --- |
| 首页 / 分页页 | 站点标题 | 站点根目录 `_config.yml` → `title` |
| 文章页 / 普通页面 | 页面标题 | 文章/页面 Front-matter `title` |
| 归档 / 分类 / 标签 | 自动生成标题 | `layout/includes/head.pug` 与语言包 |

左上角品牌名与中间页面名称是两个独立配置：

- 左上角品牌名：主题 `_config.yml` → `site.name.custom`
- 首页/分页中间提示：站点根目录 `_config.yml` → `title`

两个值相同的时候，首页下滑就会出现两个相同的文字，看起来像“重复”。

### 14.3 隐藏方式

主题没有内置开关，可通过 `extends.head` 注入样式隐藏：

```yaml
extends:
  head:
    - '<style>#page-name-mask { display: none !important; }</style>'
```

如需保留但区分内容，可让站点 `title` 与主题 `site.name.custom` 使用不同文本。

---

## 15. 主题品牌名（St Freya）与 CLI 字符画

### 15.1 CLI 字符画

`hexo g`、`hexo clean`、`hexo server` 等命令启动时会触发 `hexo.on('ready')`，由 `scripts/event/welcome.js` 打印字符画和版本信息。

当前已改为 **St Freya** 字符画：

- 文件：`scripts/event/welcome.js`
- 图案由 5 行 `#` 字符组成，通过 `.replace(/#/g, '●')` 转换为圆点
- 标题行：`=====================[ Hexo Theme - St Freya ]======================`
- 版本号读取 `package.json` 的 `version`
- 显示本 Fork 仓库链接：`GitHub: https://github.com/YueXia-DeLiSha/hexo-theme-St-Freya`
- 保留 `Based on Solitude` 上游仓库署名，符合 Apache-2.0 的归属保留要求
- 注：GitHub 仓库名不允许包含空格，因此链接使用连字符形式 `hexo-theme-St-Freya`

### 15.2 修改过的品牌显示位置

| 位置 | 文件 | 内容 |
| --- | --- | --- |
| 站点标题 / 浏览器标题 / 首页导航提示 | 站点 `_config.yml` | `title: St Freya` |
| 左上角品牌名 | 主题 `_config.yml` | `site.name.custom: St Freya` |
| 主题默认配置 | `scripts/event/merge_config.js` | `site.name.custom`、`aside.card.content1` 等默认文案 |
| CLI 启动字符画 | `scripts/event/welcome.js` | 字符画、`Hexo Theme - St Freya`、本 Fork GitHub 链接与上游 `Based on Solitude` 链接 |
| 浏览器控制台名称 | `layout/includes/inject/head.pug` | `console.log(' %c St Freya ...')` |
| 页脚主题署名 | `layout/includes/footer.pug` | `Theme by St Freya`，链接指向当前 Fork |
| 包描述 | `package.json` | `St Freya - A Hexo theme based on Solitude.` |

> 说明：以下内容**刻意保留**，以保证兼容性和开源协议合规：
> - JS 全局 API 名 `Solitude`、`window.Solitude`、`Solitude.*` 方法
> - localStorage 键名 `Solitude`、主题内部 `--efu-*` CSS 变量名
> - `package.json` 的 `name` 仍为 `hexo-theme-solitude`（避免影响 Hexo / CDN 内部路径）
> - `LICENSE`、原作者版权声明、上游仓库链接与仓库原始 README

### 15.3 自定义其他字符画

直接修改 `scripts/event/welcome.js` 中的 `logo` 多行字符串即可：

- 使用 `#` 作为像素字符（会被替换为 `●`）
- 保持每行长度接近，避免 Windows 终端/窄窗口下换行错位
- 修改后执行 `npx hexo clean && npx hexo generate` 即可看到新效果

---

## 16. 可自定义项总览

| 想改什么 | 配置文件 / 位置 | 配置项或节点 | 说明 |
| --- | --- | --- | --- |
| 站点标题（浏览器标题、首页导航提示） | 站点根目录 `_config.yml` | `title` / `subtitle` / `description` | 当前为 `St Freya` |
| 左上角品牌名 | 主题 `_config.yml` | `site.name` | `class: text / i_class / img`，`custom` 为文本、图标类或图片路径 |
| 网站背景图 | 主题 `_config.yml` | `background.image` / `background.dark_image` | 本地路径或远程 URL |
| 背景尺寸 / 位置 / 固定 | 主题 `_config.yml` | `background.size` / `position` / `fixed` | `cover` `contain` `auto` 等 |
| 背景暗色遮罩 | 主题 `_config.yml` | `background.overlay` | 0–1，越大越暗 |
| 毛玻璃模糊度 | 主题 `_config.yml` | `background.glass_blur` | 单位 px，越大越模糊 |
| 毛玻璃透明度 | 主题 `_config.yml` | `background.glass_opacity` | 0–1，越小越透明，当前 `0.5` |
| 是否启用网站背景与毛玻璃 | 主题 `_config.yml` | `background.enable` | `false` 恢复原纯色背景 |
| 手机端背景图显示 | 主题 `_config.yml` | `background.mobile_enable` | `true` 手机端显示背景；`false` 手机端隐藏背景图并回退主题背景色（≤ 768px） |
| 信息卡背景图 | 主题 `_config.yml` | `aside.my_card.background` | 留空恢复主题色渐变 |
| 信息卡文案 / 状态 | 主题 `_config.yml` | `aside.my_card.description` / `state` / `witty_words` | 展示文本可改 |
| 首页文章列表布局 | 主题 `_config.yml` | `index_post_list.direction` / `column` / `cover` | `column` / `row`；2 或 3 列；封面左右分布 |
| 封面方向自适应 | 主题 `_config.yml` | `index_post_list.cover_adapt` | `false` 关闭，恢复默认封面排版 |
| 主题强调色 | 主题 `_config.yml` | `theme_color.dark` / `light` | 十六进制颜色 |
| 导航悬停文字色 | 主题 `_config.yml` | `theme_color.nav_hover_text.dark` / `.light` | 主题色背景上的悬停 / 选中态文字颜色 |
| 深浅模式 | 主题 `_config.yml` | `display_mode.type` | `auto` / `dark` / `light` |
| 字体与字号 | 主题 `_config.yml` | `font.*` | 全局字体、代码字体与大小 |
| 导航菜单 | 主题 `_config.yml` | `nav.menu` / `nav.group` / `nav.right` | 菜单项与分组下拉；默认示例采用学园风格名称 |
| 默认中文命名（学园风格） | `languages/zh-CN.yml`、`languages/default.yml`、`nav.menu` | `page.archives` / `page.category` / `page.tags` / `page.tag`、菜单键名 | 学园档案室 / 档案分类处 / 档案标签 / 关于学园；`en` / `zh-TW` / `es` 未改动 |
| 侧边栏卡片顺序 / 吸附 | 主题 `_config.yml` | `aside.home` / `aside.post` / `aside.page` 的 `Sticky` / `noSticky` | 控制展示哪些卡片 |
| 隐藏下滑居中的页面名称 | 主题 `_config.yml` | `extends.head` | 注入 `<style>#page-name-mask{display:none!important}</style>` |
| 评论系统 | 主题 `_config.yml` | `comment.*` 及各评论服务配置 | Twikoo / Waline / Valine / Artalk / Giscus |
| 页脚内容 | 主题 `_config.yml` + `layout/includes/footer.pug` | `footer.*`、模板文案 | 备案、主题署名、链接 |
| 页脚扩展信息（徽标 / 运行时间 / 访客统计） | 主题 `_config.yml` + `layout/includes/footer.pug` | `footer.extra.*` | 位于版权栏上方，左侧徽标与运行时间、右侧访客统计图 |
| 页脚扩展图片链接 | 主题 `_config.yml` + `layout/includes/footer.pug` | `footer-extends`（或 `footer.extends`） | 位于版权栏上方、`footer.extra` 之前，按 `direction` 分左右两组插入图片链接 |
| 文章页头图背景 | `layout/includes/header.pug` + `source/css/_post/meta.styl` | `--post-bg-cover` | 自动使用文章封面生成模糊暗化背景 |
| CLI 字符画与主题名 | `scripts/event/welcome.js` | `logo` 字符串、标题行 | 改后重新生成生效 |
| 页脚主题署名链接 | `layout/includes/footer.pug` | `themeRepoUrl` | 当前指向本 Fork |
| 浏览器控制台品牌 | `layout/includes/inject/head.pug` | `console.log(' %c St Freya ...')` | 控制台输出 |

---

## 17. 文章头图背景与页脚扩展信息（2026-12-27）

### 17.1 文章页头图背景

St Freya 4.0.0（上游 Solitude v4）的文章页 `#page-header.post-bg` 默认只绘制主题色纯色块（`--efu-main`），在启用站点背景后显得突兀。现改为自动使用当前文章封面作为模糊暗化背景：

- 模板：`layout/includes/header.pug` 在文章页为 `#page-header` 输出内联变量 `--post-bg-cover: url("封面地址")`
- 样式：`source/css/_post/meta.styl` 中 `#page-header.post-bg::before` 使用 `linear-gradient(...), var(--post-bg-cover, none)`，配合 `filter: blur(16px) saturate(1.15)` 与 `transform: scale(1.12)` 铺满并裁切边缘
- 无封面文章仍输出 `not-top-img`（60px 顶栏），不会出现空白头图；`--post-bg-cover` 缺失时回退为原主题色
- 无封面文章的 `#post-info` 直接渲染在 `#post` 卡片内部（`layout/post.pug`），原先使用 `background: var(--efu-hovertext)`（浅色模式下即主题蓝色）形成卡片内的大色块。现改为透明背景，标题 / 分类 / 标签 / 元信息改用 `--efu-fontcolor`、`--efu-secondtext` 与 `--efu-theme-op` 等卡片内文字色，移动端保持左对齐；`#post` 的毛玻璃或卡片底色直接透出
- 移动端（≤ 768px）头图伪元素铺满整个头部，`#post-info` 底部改为黑色渐变遮罩，保证白色标题可读
- 标题、分类、元信息文字增加轻微 `text-shadow`，右侧封面卡片（`.post-cover-aside`）保持不变

### 17.2 页脚扩展信息

原先通过 `extends.body` 直接向 `<body>` 末尾注入的访客统计图、站点徽标与运行时间脚本内容会脱离 `<footer>`，在页脚下方形成大块纯色区域。现由主题页脚模板统一渲染：

```yaml
footer:
  extra:
    enable: true
    badge:
      enable: true
      image: /img/your-badge.webp       # 站点徽标图片地址（示例占位，请替换为自有图片或图床地址）
      url: https://example.com/          # 点击跳转地址（示例占位，可留空）
      alt: St Freya
    runtime:
      enable: true
      start: 2024-01-01 00:00:00         # 站点创建时间（示例占位，请按实际填写）
      prefix: 本站已运行
    visitors:
      enable: true
      image: /img/your-visitors.svg      # 访客统计图地址（示例占位，请替换为自有地址）
      url:                               # 点击跳转地址（示例占位，可留空）
      alt: 访客计数
```

- DOM 位置：`footer#footer` 内、`#footer-bar` 版权栏上方，`.footer-extra` 采用最大宽度 1400px 的左右分布（左侧品牌徽标 + 运行时间，右侧访客统计图），移动端自动纵向居中堆叠
- 运行时间由 `data-site-runtime` 元素与一小段内联脚本实时计算（`x年x月x天x时x分`），监听 `pjax:complete` 事件，Pjax 换页后自动刷新；定时器全局只创建一次
- 页脚分组 `#st-footer` 与评论弹幕 `.comment-barrage` 仅在配置启用时渲染，不再输出空节点及其外边距
- 启用站点背景（`background.enable`）时，`#footer` 在 `site-background.styl` 中复用毛玻璃底色，`#footer-bar` 背景透明
- 站点侧主题配置中已删除 `extends.body` 里对应的三段注入，迁移到 `footer.extra`

---

## 18. 页脚扩展图片链接（`footer-extends`）

页脚新增扩展图片链接能力：在主题配置顶层添加 `footer-extends` 列表，即可向页脚插入任意数量的图片链接；`direction` 将其分到左 / 右两组，分别靠左、靠右对齐。

```yaml
footer-extends:
  - name: 圣芙蕾雅学园           # 名称：用作 title / aria-label；未填写 image 时作为文字链接显示
    image: /img/your-badge.webp  # 图片地址（本地路径或完整 URL）
    url: https://example.com/    # 点击跳转地址，留空则仅展示图片
    alt: 圣芙蕾雅学园            # 图片 alt，留空时回退为 name
    rel: noopener noreferrer     # 链接 rel；外部链接留空时默认 noopener noreferrer
    direction: left              # left / right
    width: 200                   # 数字按 px 处理，也可写 200px / 12rem / auto
    height: 40                   # 数字按 px 处理，也可写 40px / 2.5rem / auto
  # 第一项↑ 第二项↓
  - name: 第二个徽章
    image: /img/another-badge.webp
    url: https://example.org/
    direction: right
    height: 32
```

| 字段 | 说明 |
| --- | --- |
| `name` | 名称，用作链接的 `title` 与 `aria-label`；未填写 `image` 时作为文字链接显示；`name` 与 `image` 都为空时跳过该项 |
| `image` | 图片地址，支持本地路径与完整 URL |
| `url` | 点击跳转地址，留空时渲染为不可点击的 `<span>`，仅展示图片或文字 |
| `alt` | 图片 `alt`，留空时回退为 `name` |
| `rel` | 链接 `rel` 属性；未填写且为外部链接（`http(s)://` 或 `//`）时默认 `noopener noreferrer` |
| `direction` | `left` 或 `right`（不区分大小写，缺省或非法值按 `left` 处理），决定归入左侧组还是右侧组 |
| `width` / `height` | 图片尺寸；纯数字按 `px` 处理，支持 `px` / `rem` / `em` / `%` / `vw` / `vh` / `vmin` / `vmax` / `pt` / `ch` / `ex` 与 `auto`，非法值忽略；两者都留空时默认高 `30px`、宽自适应；只填一项时另一项为 `auto` |

行为说明：

- DOM 结构：`.footer-extends > .footer-extends-inner > .footer-extends-group.footer-extends-left | .footer-extends-right > a.footer-extends-item | span.footer-extends-item > img`；无任何有效项时整块不渲染，不输出空节点
- 位置：`footer#footer` 内、`#footer-bar` 版权栏上方、`.footer-extra` 之前；`footer.extra` 关闭时仍可单独使用
- 外链（`http(s)://` 或 `//`）自动 `target="_blank"`；站内链接当前页跳转，仅在显式配置 `rel` 时输出该属性
- 图片带 `nolazyload` 类与 `loading="lazy"`，避免被站点的懒加载占位图替换；`width` / `height` 以经过白名单校验的行内样式写到 `<img>` 上
- 响应式：桌面端左右两组分别靠左 / 靠右；宽度 ≤ 768px 时纵向堆叠并居中对齐，组内自动换行
- 配置入口：主题 `_config.yml` 顶层 `footer-extends`（推荐）或 `footer.extends`（别名），两者同时存在时以 `footer-extends` 为准
- 辅助函数：`scripts/helper/footer_extends.js` 注册 `footer_extends()`，负责字段清洗、尺寸规范化与左右分组；模板 `layout/includes/footer.pug` 的 `footerExtendsList()` mixin 负责渲染；样式位于 `source/css/_layout/footer.styl`

---

## 19. 变更记录

| 日期 | 变更内容 | 涉及文件 |
| --- | --- | --- |
| 2026-12-30 | 文档与模板脱敏：清理本地目录名、本地测试地址与个人站点域名，issue 模板示例路径改为通用占位路径 | 见 `CHANGELOG.md`「文档与记录」 |
| 2026-12-30 | 移动端顶部分类栏改为“栏透明 + 按钮毛玻璃”：`.home-category-bar` 在 ≤768px 下不再使用 `var(--efu-background)` 纯色底（`transparent`），也不再输出整条毛玻璃背景；启用站点背景且未隐藏手机端背景图时，仅为未选中胶囊按钮应用 `var(--site-glass-bg)` + `backdrop-filter` + `var(--site-glass-border)` 边框，选中态保留主题色，整体与 PC 端一致 | `source/css/_page/_home/category-bar.styl`、`source/css/_layout/site-background.styl`、`docs/cover-adapt.md`、`docs/features.md`、`CHANGELOG.md` |
| 2026-12-30 | 修复移动端页脚白条（两处）：`#footer` 顶部白色描边（`rgba(255,255,255,.45)`）与 `#footer-bar` 的浅色 `border-top`（`#e3e8f7`）在毛玻璃页脚上显示为白色横线；在 `body.has-site-bg` 下将两处均改为 `border-top: none`（详细排查与验证记录见 `CHANGELOG.md`） | `source/css/_layout/site-background.styl`、`docs/cover-adapt.md`、`CHANGELOG.md` |
| 2026-12-30 | 学园风格默认中文命名：默认归档页 / 分类页 / 标签页名称与侧边栏标签改为 学园档案室 / 档案分类处 / 档案标签，导航菜单“我的”改为“关于学园”；同步主题示例配置与工程内默认语言 | `languages/zh-CN.yml`、`languages/default.yml`、`_config.yml`、站点 `_config.st-freya.yml`、`docs/cover-adapt.md`、`docs/features.md`、`CHANGELOG.md` |
| 2026-12-30 | 新增面向使用者的《圣芙蕾雅主题（St Freya）功能配置说明》`docs/features.md`：只说明新增功能怎么配置（功能总览、配置项、默认值、示例、构建排错），不记录修改 / 排查过程；各语言 README 添加中文主题名“圣芙蕾雅主题”，中文 README 新增“相较于原主题新增功能”对照表并区分“原主题已有功能”，同步文档入口；`NOTICE.md` 标题补充中文名；`package.json` 的 `files` 白名单加入 `docs/features.md` 并补充中文主题名描述 | `docs/features.md`、`README*.md`、`docs/cover-adapt.md`、`CHANGELOG.md`、`NOTICE.md`、`package.json` |
| 2026-12-30 | 新增页脚扩展图片链接 `footer-extends`：按 `direction` 分左右两组插入图片链接，支持 `name` / `image` / `url` / `alt` / `rel` / `width` / `height`，移动端堆叠居中，无配置时不输出空节点 | `layout/includes/footer.pug`、`source/css/_layout/footer.styl`、`scripts/helper/footer_extends.js`、`_config.yml`、`scripts/event/merge_config.js`、`docs/cover-adapt.md`、`docs/features.md`、`CHANGELOG.md` |
| 2026-12-27 | 文章页头部由主题色大色块改为文章封面模糊暗化背景；移动端同步调整遮罩；无封面文章卡片内的 `#post-info` 改为透明背景与常规文字色，消除卡片内蓝色块 | `layout/includes/header.pug`、`source/css/_post/meta.styl`、`docs/cover-adapt.md` |
| 2026-12-27 | 修复页脚过大与内容散落：新增 `footer.extra`（徽标 / 运行时间 / 访客统计），移除空节点占位，页脚启用毛玻璃底色；站点配置中将原 `extends.body` 注入迁移到 `footer.extra` | `layout/includes/footer.pug`、`source/css/_layout/footer.styl`、`source/css/_layout/site-background.styl`、`_config.yml`、`scripts/event/merge_config.js`、站点 `_config.st-freya.yml`、`CHANGELOG.md`、`docs/cover-adapt.md` |
| 2026-12-27 | 新增 `background.mobile_enable` 手机端背景显示开关：`false` 时 ≤ 768px 隐藏背景图并回退主题背景色，桌面端不受影响 | `_config.yml`、`scripts/event/merge_config.js`、`layout/includes/layout.pug`、`source/css/_layout/site-background.styl`、`docs/cover-adapt.md` |
| 2026-12-26 | 新增文章封面横屏 / 竖屏 / 方形自适应排版功能，并完成真实图片测试 | `source/js/cover-adapt.js`、`source/js/main.js`、`source/css/_layout/recent-post.styl`、`source/css/_post/meta.styl`、`layout/includes/widgets/home/postList.pug`、`layout/includes/widgets/post/postMeta.pug`、`layout/includes/head/config.pug`、`scripts/event/merge_config.js`、`_config.yml` |
| 2026-12-26 | 修复竖屏与横屏卡片高度不一致：引入 `--cover-card-height` 统一卡片高度，竖屏 / 方形封面宽度改为按高度与比例计算 | `source/css/_layout/recent-post.styl`、`docs/cover-adapt.md` |
| 2026-12-26 | 新增本文档 | `docs/cover-adapt.md` |
| 2026-12-26 | 新增网站背景与毛玻璃模块，配置写入 `_config.yml` → `background`；新增 `site-background.styl` | `_config.yml`、`layout/includes/layout.pug`、`source/css/_layout/site-background.styl`、`scripts/event/merge_config.js` |
| 2026-12-26 | 信息卡背景改为可配置 `aside.my_card.background`，移除信息卡头像显示 | `_config.yml`、`layout/includes/widgets/aside/asideInfoCard.pug`、`source/css/_layout/aside.styl` |
| 2026-12-26 | 主题品牌改名 St Freya，重绘 CLI 启动字符画，更新控制台与页脚署名 | `scripts/event/welcome.js`、`_config.yml`、`layout/includes/inject/head.pug`、`layout/includes/footer.pug`、`scripts/event/merge_config.js`、`package.json`、站点 `_config.yml` |
| 2026-12-26 | 补充网站背景、毛玻璃、信息卡、导航页面名称、品牌字符画与可自定义项总览文档 | `docs/cover-adapt.md` |
| 2026-12-26 | 信息卡背景图改为主题内置演示图（米哈游官方宣传图），移除文档中的本地测试目录引用，网站背景改为自动生成的 `1920 x 1080` 尺寸占位图，并追加演示图片版权声明 | `_config.yml`、`source/img/card-info-bg.webp`、`source/img/site-bg-demo.webp`、`NON_COMMERCIAL_NOTICE.md`、`MODIFICATION_SCOPE.md`、`NOTICE.md`、`docs/cover-adapt.md` |
| 2026-12-26 | 页脚增加 `Based on Solitude` 链接；所有修改过的原文件头部加入 `Modified by YueXia-DeLiSha` 标记；新增 `CHANGELOG.md` 汇总全部修改文件 | `layout/includes/footer.pug`、各修改文件、`CHANGELOG.md` |
| 2026-12-26 | 移除演示内容：删除 `source/img/demo/` 演示图片并将必需的默认图迁移到 `source/img/`；移除站点演示文章与占位封面图 | `source/img/card-info-bg.webp`、`source/img/site-bg-demo.webp`、`docs/shared-assets.json`、`CHANGELOG.md` |
| 2026-12-26 | 发布适配：包名改为 `hexo-theme-st-freya`，更新 package/README 元数据；删除 `docs/brand/` 预览截图与提示词文件；更新米哈游官方宣传图与 `sfly.png` 版权说明 | `package.json`、`package-lock.json`、`scripts/event/cdn.js`、`README*.md`、`NON_COMMERCIAL_NOTICE.md`、`MODIFICATION_SCOPE.md`、`NOTICE.md`、`CHANGELOG.md` |
