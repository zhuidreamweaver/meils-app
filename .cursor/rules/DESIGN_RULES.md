#  Design Rules — AI 编码约束文件

# Version: 1.2 | 适用范围: apps/footer-static-page

---

## COLORS

- DO: 使用 `var(--color-core-brand-6)` 作为所有主要品牌蓝色场景，不硬编码 `#0068ff`
- DO: 使用 `var(--color-text-text-primary)` / `var(--color-text-text-secondary)` / `var(--color-text-text-tertiary)` 区分文字层次
- DO: 使用 `var(--color-line-border-subtle)` 作为默认边框色；强调场景使用 `var(--color-line-border-strong)`
- DO: 上涨用 `var(--color-function-trade-buy)`，下跌用 `var(--color-function-trade-sell)`，不硬编码颜色值
- DO: 成功 / 错误 / 警告状态文字统一使用 `var(--color-text-text-success)` / `var(--color-text-text-error)` / `var(--color-text-text-warning)`
- DO: 背景色使用语义 token：页面 `var(--color-bg-primary)`，卡片 `var(--color-bg-secondary)`，弹层 `var(--color-bg-tertiary)`
- DO: 始终保持浅色/深色的场景使用 `var(--color-bg-always-white)` / `var(--color-bg-always-black)`
- DON'T: 不直接写 `#0068ff`、`#387CF2`、`#f2f3f4`、`#1f2023` 等硬编码色值
- DON'T: 不直接写 `rgba(13,31,66,0.07)` 等阴影颜色，使用 `var(--shadow-md)`
- DON'T: 不在组件内部设置 dark mode 专属颜色，统一由 `.classic-dark` 选择器下的 token 覆盖

---

## TYPOGRAPHY

- DO: 字号统一使用 `responsiveFontPlugin` 生成的 `fsp-text-{key}` 类（如 `fsp-text-h1`、`fsp-text-b5`），大多数场景下自动处理移动端响应式；但当自动生成的移动端字号与视觉稿不符时，仍需手动追加 `sm:fsp-text-{key}` 覆盖
- DO: 字重使用 `fsp-font-{regular|medium|semibold|bold}` Tailwind 类，不写裸数字
- DO: 行高使用 `fsp-leading-{tight|snug|normal|relaxed}` Tailwind 类；多行正文添加 `fsp-leading-[150%]`
- DO: 字体族始终为 `fsp-font-sans`，代码片段使用 `fsp-font-mono`
- DON'T: 不直接写 `font-size: 32px`，使用 `fsp-text-{key}` 类
- DON'T: 不使用 Tailwind 内置的 `text-xl`、`text-2xl` 等，项目使用自定义字号阶梯

---

## SPACING

- DO: 所有间距使用 4px 基础单元的倍数（4、8、12、16、20、24、32…）
- DO: 卡片内边距使用 `fsp-p-[24px]`（标准）或 `fsp-p-[32px]`（宽松），移动端收敛为 `sm:fsp-p-[16px]`
- DO: Section 上下边距使用 `fsp-section-block` 工具类（桌面 90px，移动 24px 自动处理）
- DO: 按钮水平内边距 `fsp-px-[32px]`，桌面按钮高度 `fsp-h-[56px]`，移动端 `sm:fsp-h-[44px]`
- DO: 列表项 / 图标间距使用 `fsp-gap-[8px]` 或 `fsp-gap-[12px]`
- DON'T: 不使用奇数 px（如 `7px`、`13px`、`51px`），统一取最近 4px 倍数
- DON'T: 不直接写 `padding: 60px 0`，使用 `fsp-section-block` 工具类

---

## BORDER RADIUS

- DO: 按钮、输入框、模态框圆角统一使用 `--radius-md`（8px）→ `fsp-rounded-[8px]`
- DO: 标准卡片圆角使用 `fsp-rounded-[16px]`，特色 / 大型卡片使用 `fsp-rounded-[20px]`；响应式写法 `sm:fsp-rounded-[12px]`
- DO: 圆形头像 / 胶囊按钮使用 `--radius-full`（9999px）→ `fsp-rounded-full`
- DO: 进度条指示点使用 `--radius-xs`（2px），进度条轨道使用 `--radius-lg`（12px）
- DON'T: 不混用 8px 和 99px 作为同类按钮的圆角；胶囊形按钮固定用 `fsp-rounded-full`
- DON'T: 不在同一页面同类卡片中随意混用 16px 和 20px 两种圆角

---

## SHADOWS

- DO: 卡片悬停使用 `var(--shadow-md)`
- DO: Focus Ring 使用 `var(--shadow-focus)` 而非自定义 outline 样式
- DO: 弹层 / 模态框使用 `var(--shadow-lg)`
- DON'T: 不在非交互元素上添加阴影
- DON'T: 不直接写 `box-shadow: 0 7px 20px 0 #0d1f4212`

---

## LAYOUT & BREAKPOINTS

- DO: 页面容器使用 `fsp-center-container` 工具类，不自行定义 max-width + padding
- DO: Section 包装使用 `fsp-section-block`，不单独写 `padding: 90px 0`
- DO: 断点为 **max-width** 方向（大屏默认，小屏覆盖）：`sm:` = ≤768px（移动）、`md:` = ≤992px（平板）、`lg:` = ≤1024px、`xl:` = ≤1248px
- DO: 移动端隐藏用 `fsp-hide-in-mobile`，桌面端隐藏用 `fsp-hide-in-pc`
- DO: 最大容器宽度 1200px，使用 `--layout-max-width`
- DON'T: 不直接写 `max-width: 1200px; padding: 0 24px`，使用 `fsp-center-container`
- DON'T: 不使用 `@media (max-width: 600px)` 等非标准断点

---

## Z-INDEX

- DO: z-index 使用语义变量：`--z-dropdown`（10）、`--z-sticky`（90）、`--z-overlay`（99）、`--z-bar`（100）
- DON'T: 不随意使用 `z-index: 999` 或 `z-index: 9999`

---

## ANIMATIONS & TRANSITIONS

- DO: 状态切换（颜色、透明度）使用 `--duration-normal`（300ms）
- DO: 位置 / 变形动画使用 `--duration-slow`（500ms）
- DO: 跑马灯无限滚动使用 `.animate-marquee`（40s linear infinite）
- DO: 持续动画元素加 `will-change: transform` 优化性能
- DO: 悬停暂停动画使用 `animation-play-state: paused` 而非 JS 控制
- DON'T: 不直接写 `transition: all 0.3s`，明确指定属性和使用 token 时长
- DON'T: 不对不需要动画的属性使用 `will-change`

---

## DARK MODE

- DO: 所有颜色使用 core-lib 语义 token（`--color-bg-*`、`--color-text-text-*`、`--color-line-*`、`--color-function-*`），暗色模式通过 `.classic-dark` 自动覆盖
- DO: 始终保持浅色/深色的场景使用 `var(--color-bg-always-white)` / `var(--color-bg-always-black)`
- DON'T: 不在组件内写 `.classic-dark &` 直接覆盖颜色，应通过修改 token 值实现
- DON'T: 不硬编码暗色专属值如 `#1f2023`、`#484b51`

---

## COMPONENTS

### 通用规则
- DO: 按钮文字字重始终为 `fsp-font-bold`（700）
- DO: 交互卡片始终有 `cursor: pointer` 和 hover shadow（`var(--shadow-md)`）
- DO: 表单元素（input、select）圆角使用 `--radius-md`（8px）
- DO: 图标大小遵循 16px / 20px / 24px 三档
- DON'T: 不在组件内使用内联 style 定义颜色、字号、间距，优先使用 CSS token 或 Tailwind 类
- DON'T: 不跳过 Focus Ring 样式，所有可聚焦元素必须有 `--shadow-focus` 的焦点环

### Banner 默认规则
- DO: Banner 由 `一级标题 + 副标题 + 按钮区 + 主图` 组成，标题是第一视觉焦点
- DO: 一级标题使用 `fsp-text-d1` / `fsp-text-d2` / `fsp-text-h1`，字重 600，颜色 text-primary
- DO: 副标题使用 `fsp-text-b1` / `fsp-text-s4`，颜色 text-secondary，字重 400～500
- DO: 按钮区 PC 横向排列、Mobile 纵向全宽；按钮间距 PC `fsp-gap-[16px]`，Mobile `fsp-gap-[12px]`
- DO: 主图 PC 在右侧，Mobile 改为纵向排列；主图尺寸必须明显大于普通配图

### 卡片默认规则
- DO: 标准卡片圆角 `fsp-rounded-[20px]`，内边距 PC `fsp-p-[24px]`，Mobile `sm:fsp-p-[16px]`
- DO: 卡片之间 gap 默认 `fsp-gap-[24px]`，Mobile `sm:fsp-gap-[16px]`
- DO: PC 默认 2 或 3 列，Mobile 默认 1 列；栅格用 `fsp-grid fsp-grid-cols-{n}`
- DO: 卡片标题和描述之间距离 `fsp-mb-[8px]` 到 `fsp-mb-[12px]`

### 区块（Section）默认规则
- DO: 区块标题使用 `fsp-text-h2` 或 `fsp-text-h3`，字重 600
- DO: 标题到下方内容距离：PC `fsp-mb-[40px]`，Mobile `sm:fsp-mb-[16px]`
- DO: 区块描述使用 text-secondary 颜色，字号小于标题一级

---

## CODE CONVENTIONS

- DO: 新增或修改组件样式时，**强制使用 Tailwind 类实现**，不再新增 styled-components 代码
- DO: Tailwind 类使用 `fsp-` 前缀（项目配置），字号类同样使用 `fsp-text-*` 前缀
- DO: 新增项目级 token（圆角、阴影、z-index、动画）时更新 `src/styles/design-tokens.css`
- DO: 字符串使用单引号 `'`，不使用双引号
- DO: 翻译 key 长度不超过 25 个字符，必须小写
- DO: 条件渲染移动端使用 `isMobile === true` 判断
- DON'T: 不新增任何 `styled-components` 的 `styled.xxx` 或 `css` 模板字符串样式
- DON'T: 不在一个组件内同时出现 `fsp-px-[24px]`（Tailwind）和 `padding: 24px`（CSS）描述相同间距
- DON'T: 不使用 `style={{ }}` 内联样式定义颜色、字号、间距等设计 token 管辖的属性
