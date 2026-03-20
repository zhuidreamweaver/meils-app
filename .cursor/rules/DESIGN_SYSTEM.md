#  Footer Static Page — Design System

> 版本：1.1 | 2026-03-17

---

## 1. 设计理念总结

### 视觉风格

**现代金融科技品牌风格**。整体呈现克制、专业、数据密集的视觉语言，兼顾品牌识别度（Gate 蓝）和功能性信息层次。

### 核心原则

- 完整的多层色彩语义体系（core → semantic → component）
- 响应式排版系统完善，桌面/移动各自独立的字号阶梯，通过 `fsp-text-*` 类自动切换
- 深色模式通过 `.classic-dark` 选择器完整支持，无需手写暗色覆盖
- 间距系统基于 4px 基础单元，阶梯合理

### 接入方式

```ts
// tailwind.config.ts
import { tailwindPresetV3 } from '@gateio/core-lib/src/tailwind/v3/tailwind.config'
export default { presets: [tailwindPresetV3] }
```

```css
/* global.css */
@import '@gateio/core-lib/src/styles/theme_colors_v5.css';
@import '@gateio/core-lib/src/styles/theme_spacing_v5.css';
@import '@gateio/core-lib/src/styles/theme_fonts.css';
```

---

## 2. 颜色体系

 采用**两层颜色体系**：

```
Primitive（基础色板）
    ↓ 引用
Semantic（语义色）── 亮色主题 :root
                  └─ 暗色主题 :root .classic-dark
```

### 2.1 Primitive 基础色板

基础色板定义 hex 值，不随主题切换。命名：`--color-core-{palette}-{step}`

#### 品牌蓝 Brand

| Token         | CSS 变量                | 值            |
| ------------- | ----------------------- | ------------- |
| 3             | `--color-core-brand-3`  | `#7abdff`     |
| 4             | `--color-core-brand-4`  | `#52a3ff`     |
| 5             | `--color-core-brand-5`  | `#247cff`     |
| **6（主色）** | `--color-core-brand-6`  | **`#0068ff`** |
| 7             | `--color-core-brand-7`  | `#004fd9`     |
| 8             | `--color-core-brand-8`  | `#003cb3`     |
| 10            | `--color-core-brand-10` | `#232840`     |

#### 中性色 Neutral

| Token | CSS 变量                     | 值        |
| ----- | ---------------------------- | --------- |
| White | `--color-core-neutral-white` | `#ffffff` |
| 1     | `--color-core-neutral-1`     | `#fafafa` |
| 2     | `--color-core-neutral-2`     | `#f2f3f4` |
| 3     | `--color-core-neutral-3`     | `#dfe0e2` |
| 4     | `--color-core-neutral-4`     | `#c4c7ca` |
| 5     | `--color-core-neutral-5`     | `#a0a3a7` |
| 6     | `--color-core-neutral-6`     | `#84888c` |
| 7     | `--color-core-neutral-7`     | `#484b51` |
| 8     | `--color-core-neutral-8`     | `#303236` |
| 11    | `--color-core-neutral-11`    | `#1f2023` |
| 12    | `--color-core-neutral-12`    | `#070808` |

#### 交易色 / 功能色

| 色系               | 主色 Token                  | 值        | 用途      |
| ------------------ | --------------------------- | --------- | --------- |
| GreenTrade（买入） | `--color-core-greentrade-6` | `#2bc287` | 上涨/买入 |
| RedTrade（卖出）   | `--color-core-redtrade-6`   | `#f74b60` | 下跌/卖出 |
| GreenFunct（成功） | `--color-core-greenfunct-6` | `#2bc235` | 成功状态  |
| RedFunct（错误）   | `--color-core-redfunct-6`   | `#f7594b` | 错误状态  |
| Orange（警告）     | `--color-core-orange-6`     | `#ff9447` | 警告状态  |
| Yellow（星标）     | `--color-core-yellow-6`     | `#febe00` | 星标/收藏 |

### 2.2 Semantic 语义色

#### 背景色（Background）

| Token                  | CSS 变量                       | 亮色值      | 暗色值      | 用途               |
| ---------------------- | ------------------------------ | ----------- | ----------- | ------------------ |
| `bg-primary`           | `--color-bg-primary`           | `#ffffff`   | `#131516`   | 主背景（页面级）   |
| `bg-secondary`         | `--color-bg-secondary`         | `#fafafa`   | `#1f2023`   | 次级背景（卡片等） |
| `bg-tertiary`          | `--color-bg-tertiary`          | `#f2f3f4`   | `#1f2023`   | 三级背景           |
| `bg-quaternary`        | `--color-bg-quaternary`        | `#dfe0e2`   | `#303236`   | 四级背景           |
| `bg-inverse-primary`   | `--color-bg-inverse-primary`   | `#070808`   | `#ffffff`   | 反色主背景         |
| `bg-inverse-secondary` | `--color-bg-inverse-secondary` | `#18191b`   | `#fafafa`   | 反色次级背景       |
| `bg-always-white`      | `--color-bg-always-white`      | `#ffffff`   | `#ffffff`   | 始终白色           |
| `bg-always-black`      | `--color-bg-always-black`      | `#070808`   | `#070808`   | 始终黑色           |
| `bg-mask`              | `--color-bg-mask`              | `#00000080` | `#00000080` | 遮罩层             |

**Tailwind 用法**：`fsp-bg-bg-primary`、`fsp-bg-bg-secondary`

#### 文字色（Text）

| Token                  | CSS 变量                       | 亮色值    | 暗色值    | 用途               |
| ---------------------- | ------------------------------ | --------- | --------- | ------------------ |
| `text-text-primary`    | `--color-text-text-primary`    | `#070808` | `#ffffff` | 主要文字           |
| `text-text-secondary`  | `--color-text-text-secondary`  | `#84888c` | `#a0a3a7` | 次要文字           |
| `text-text-tertiary`   | `--color-text-text-tertiary`   | `#a0a3a7` | `#84888c` | 辅助说明           |
| `text-text-brand`      | `--color-text-text-brand`      | `#0068ff` | `#247cff` | 品牌色文字         |
| `text-text-success`    | `--color-text-text-success`    | `#2bc235` | `#2bc235` | 成功状态           |
| `text-text-error`      | `--color-text-text-error`      | `#f7594b` | `#f7594b` | 错误状态           |
| `text-text-warning`    | `--color-text-text-warning`    | `#ff9447` | `#ffae6b` | 警告状态           |
| `text-text-disable`    | `--color-text-text-disable`    | `#c4c7ca` | `#484b51` | 禁用文字           |
| `text-always-white`    | `--color-text-always-white`    | `#ffffff` | `#ffffff` | 始终白色文字       |
| `text-always-black`    | `--color-text-always-black`    | `#070808` | `#070808` | 始终黑色文字       |
| `text-inverse-primary` | `--color-text-inverse-primary` | `#ffffff` | `#070808` | 反色主文字         |
| `text-brand-white`     | `--color-text-brand-white`     | `#0068ff` | `#ffffff` | 品牌白（亮暗异值） |

**Tailwind 用法**：`fsp-text-text-text-primary`、`fsp-text-text-text-secondary`

#### 边框 & 分割线（Line）

| Token                  | CSS 变量                       | 亮色值    | 暗色值    | 用途     |
| ---------------------- | ------------------------------ | --------- | --------- | -------- |
| `line-border-subtle`   | `--color-line-border-subtle`   | `#f2f3f4` | `#1f2023` | 轻量边框 |
| `line-border-strong`   | `--color-line-border-strong`   | `#dfe0e2` | `#484b51` | 强调边框 |
| `line-divider-divider` | `--color-line-divider-divider` | `#f2f3f4` | `#1f2023` | 分割线   |

**Tailwind 用法**：`fsp-border-line-border-subtle`、`fsp-border-line-border-strong`

#### 交易色（Trade / Function）

| Token                      | CSS 变量                           | 亮色值    | 暗色值    | 用途         |
| -------------------------- | ---------------------------------- | --------- | --------- | ------------ |
| `function-trade-buy`       | `--color-function-trade-buy`       | `#2bc287` | `#2bc287` | 上涨/买入    |
| `function-trade-sell`      | `--color-function-trade-sell`      | `#f74b60` | `#f74b60` | 下跌/卖出    |
| `function-trade-buy-soft`  | `--color-function-trade-buy-soft`  | `#eaf9eb` | `#092117` | 买入浅色背景 |
| `function-trade-sell-soft` | `--color-function-trade-sell-soft` | `#feeeed` | `#341c1d` | 卖出浅色背景 |
| `function-brand`           | `--color-function-brand`           | `#0068ff` | `#0068ff` | 品牌色       |
| `function-brand-active`    | `--color-function-brand-active`    | `#004fd9` | `#004fd9` | 品牌激活态   |
| `function-brand-disabled`  | `--color-function-brand-disabled`  | `#7abdff` | `#232840` | 品牌禁用态   |
| `function-success`         | `--color-function-success`         | `#2bc235` | `#2bc235` | 成功         |

**Tailwind 用法**：`fsp-text-function-trade-buy`、`fsp-bg-function-trade-sell-soft`

#### 图标色（Icon）

| Token                         | 亮色值    | 暗色值    | 用途     |
| ----------------------------- | --------- | --------- | -------- |
| `--color-icon-icon-primary`   | `#303236` | `#ffffff` | 主要图标 |
| `--color-icon-icon-secondary` | `#484b51` | `#c4c7ca` | 次要图标 |
| `--color-icon-icon-tertiary`  | `#84888c` | `#a0a3a7` | 三级图标 |

**Tailwind 用法**：`fsp-text-icon-icon-primary`

#### 组件专用色（Cmpt）

| Token                    | CSS 变量                         | 亮色值      | 暗色值      | 用途                 |
| ------------------------ | -------------------------------- | ----------- | ----------- | -------------------- |
| `cmpt-button-primary`    | `--color-cmpt-button-primary`    | `#303236`   | `#ffffff`   | 主按钮背景           |
| `cmpt-button-soft`       | `--color-cmpt-button-soft`       | `#f5f6f7`   | `#303236`   | 次级按钮背景         |
| `cmpt-button-soft-hover` | `--color-cmpt-button-soft-hover` | `#f2f3f4`   | `#484b51`   | 次级按钮悬停         |
| `cmpt-input`             | `--color-cmpt-input`             | `#f5f6f7`   | `#1f2023`   | 输入框背景           |
| `cmpt-component-hover`   | `--color-cmpt-component-hover`   | `#f5f6f7`   | `#1f2023`   | 通用组件悬停         |
| `cmpt-tooltip-toast`     | `--color-cmpt-tooltip-toast`     | `#303236`   | `#303236`   | Tooltip / Toast 背景 |
| `cmpt-tag-gray`          | `--color-cmpt-tag-gray`          | `#f5f6f7`   | `#1f2023`   | 灰色标签             |
| `cmpt-highlight-bg`      | `--color-cmpt-highlight-bg`      | `#a7f75780` | `#a7f75780` | 高亮背景             |

**Tailwind 用法**：`fsp-bg-cmpt-button-soft`、`fsp-bg-cmpt-input`

#### 涨跌颜色方向控制

```css
/* 涨绿跌红（默认） */
.rise-green-body {
  --color-increase: var(--color-function-trade-buy); /* 绿 #2bc287 */
  --color-decrease: var(--color-function-trade-sell); /* 红 #f74b60 */
}

/* 涨红跌绿（中国大陆习惯） */
.rise-red-body {
  --color-increase: var(--color-function-trade-sell); /* 红 #f74b60 */
  --color-decrease: var(--color-function-trade-buy); /* 绿 #2bc287 */
}
```

### 2.3 暗色模式

通过 `.classic-dark` 选择器激活，所有语义 token 自动映射到暗色值。

```tsx
// _app.tsx
<body className={isDark ? 'classic-dark' : ''}>{children}</body>
```

---

## 3. 排版系统

### 3.1 字体族

```
font-family: 'Gate_Sans', Arial, sans-serif;
```

由 `@gateio/core-lib/theme_fonts.css` 提供。

### 3.2 字号阶梯（fsp-text-\* 类）

> 使用 `responsiveFontPlugin` 生成，写 PC 端类名，移动端自动切换，**无需手动加 sm: 前缀**。

#### Display（超大标题）

| 类名          | PC 端 | 移动端 | 字重 | 用途                 |
| ------------- | ----- | ------ | ---- | -------------------- |
| `fsp-text-d1` | 80px  | 32px   | 600  | 超大展示标题（首屏） |
| `fsp-text-d2` | 56px  | 32px   | 600  | 大展示标题           |

#### Heading（标题）

| 类名          | PC 端 | 移动端 | 字重 |
| ------------- | ----- | ------ | ---- |
| `fsp-text-h1` | 48px  | 28px   | 600  |
| `fsp-text-h2` | 40px  | 28px   | 600  |
| `fsp-text-h3` | 40px  | 24px   | 600  |
| `fsp-text-h4` | 32px  | 24px   | 600  |
| `fsp-text-h5` | 28px  | 20px   | 600  |
| `fsp-text-h6` | 24px  | 18px   | 600  |
| `fsp-text-h7` | 24px  | 16px   | 600  |

#### Subtitle（副标题）

| 类名          | PC 端 | 移动端 | 字重 |
| ------------- | ----- | ------ | ---- |
| `fsp-text-s1` | 24px  | 18px   | 500  |
| `fsp-text-s2` | 24px  | 16px   | 500  |
| `fsp-text-s3` | 20px  | 16px   | 600  |
| `fsp-text-s4` | 20px  | 16px   | 500  |
| `fsp-text-s5` | 18px  | 16px   | 600  |
| `fsp-text-s6` | 18px  | 16px   | 500  |
| `fsp-text-s7` | 16px  | 16px   | 600  |

#### Body（正文）

| 类名           | PC 端 | 移动端 | 字重 | 用途           |
| -------------- | ----- | ------ | ---- | -------------- |
| `fsp-text-b1`  | 20px  | 14px   | 400  | 大正文         |
| `fsp-text-b2`  | 18px  | 14px   | 400  | 较大正文       |
| `fsp-text-b3`  | 16px  | 16px   | 500  | 强调正文       |
| `fsp-text-b5`  | 16px  | 14px   | 400  | 标准正文       |
| `fsp-text-b6`  | 14px  | 14px   | 600  | 强调小正文     |
| `fsp-text-b7`  | 14px  | 14px   | 500  | 小正文（半粗） |
| `fsp-text-b8`  | 14px  | 14px   | 400  | 小正文         |
| `fsp-text-b9`  | 12px  | 12px   | 600  | 超小强调       |
| `fsp-text-b13` | 12px  | 12px   | 400  | 超小正文       |

#### BodyMulti（多行正文，行高 1.5）

| 类名           | PC 端 | 移动端 | 字重 |
| -------------- | ----- | ------ | ---- |
| `fsp-text-bm1` | 16px  | 14px   | 400  |
| `fsp-text-bm2` | 14px  | 14px   | 400  |
| `fsp-text-bm3` | 12px  | 12px   | 400  |
| `fsp-text-bm4` | 14px  | 14px   | 500  |

### 3.3 行高

| 类型 | 值                           | 用途                 |
| ---- | ---------------------------- | -------------------- |
| 紧凑 | `1.2`                        | 标题                 |
| 标准 | `1.3`                        | 副标题               |
| 正文 | `1.5` / `fsp-leading-[150%]` | 正文段落（多行必加） |

### 3.4 字重

| 值  | Tailwind 类         | 用途               |
| --- | ------------------- | ------------------ |
| 400 | `fsp-font-regular`  | 正文、说明文字     |
| 500 | `fsp-font-medium`   | 副标题、强调正文   |
| 600 | `fsp-font-semibold` | 所有标题           |
| 700 | `fsp-font-bold`     | 按钮文字、强调数字 |

---

## 4. 间距系统

### 4.1 基础单元

**4px**（所有间距值均为 4 的倍数）。常用值：4、8、12、16、20、24、32、40、48、56、64、80、96、128。

### 4.2 Tailwind 间距类用法

```tsx
// 格式：fsp-{p|m|gap}-[{数值}px]
<div className='fsp-p-[24px]'>卡片内边距 24px</div>
<div className='fsp-mb-[40px] sm:fsp-mb-[16px]'>标题下方间距</div>
<div className='fsp-flex fsp-gap-[24px] sm:fsp-gap-[16px]'>子元素间距</div>
```

### 4.3 常用场景参考

| 场景             | PC 端      | 移动端 | Tailwind 写法示例                  |
| ---------------- | ---------- | ------ | ---------------------------------- |
| 页面左右留白     | 24px       | 16px   | 由 `fsp-center-container` 自动处理 |
| Section 上下留白 | 90px       | 24px   | `fsp-section-block`                |
| 大标题下方间距   | 40px       | 16px   | `fsp-mb-[40px] sm:fsp-mb-[16px]`   |
| 区块标题下方间距 | 24px       | 16px   | `fsp-mb-[24px] sm:fsp-mb-[16px]`   |
| 标准卡片内边距   | 24px       | 16px   | `fsp-p-[24px] sm:fsp-p-[16px]`     |
| 卡片之间间距     | 24px       | 16px   | `fsp-gap-[24px] sm:fsp-gap-[16px]` |
| 小元素间距       | 16px       | 12px   | `fsp-gap-[16px] sm:fsp-gap-[12px]` |
| 按钮水平内边距   | 32px       | 24px   | `fsp-px-[32px] sm:fsp-px-[24px]`   |
| 按钮高度         | 56px       | 44px   | `fsp-h-[56px] sm:fsp-h-[44px]`     |
| 图文区 gap       | 24px～88px | —      | `fsp-gap-[24px]`（默认）           |

---

## 5. 圆角 & 阴影

### 5.1 圆角阶梯

| Token           | 值     | Tailwind 写法        | 用途                                     |
| --------------- | ------ | -------------------- | ---------------------------------------- |
| `--radius-none` | 0      | `fsp-rounded-none`   | 无圆角                                   |
| `--radius-xs`   | 2px    | `fsp-rounded-[2px]`  | 进度条指示点                             |
| `--radius-sm`   | 6px    | `fsp-rounded-[6px]`  | 小图标、标签                             |
| `--radius-md`   | 8px    | `fsp-rounded-[8px]`  | 按钮、表单元素、模态框 ✅ **主按钮标准** |
| `--radius-lg`   | 12px   | `fsp-rounded-[12px]` | 进度条轨道、小卡片移动端                 |
| `--radius-xl`   | 16px   | `fsp-rounded-[16px]` | 容器卡片标准值                           |
| `--radius-2xl`  | 20px   | `fsp-rounded-[20px]` | 特色卡片、内容卡片 ✅ **内容卡片标准**   |
| `--radius-full` | 9999px | `fsp-rounded-full`   | 圆形头像、胶囊按钮                       |

> **区分说明**：容器/布局卡片用 16px，内容/特色卡片用 20px。

### 5.2 阴影阶梯

| Token            | 值                                  | 用途         |
| ---------------- | ----------------------------------- | ------------ |
| `--shadow-none`  | none                                | 无阴影       |
| `--shadow-sm`    | `0 2px 8px 0 rgba(13,31,66,0.06)`   | 轻微悬浮     |
| `--shadow-md`    | `0 7px 20px 0 rgba(13,31,66,0.07)`  | 卡片悬停     |
| `--shadow-lg`    | `0 12px 32px 0 rgba(13,31,66,0.12)` | 弹层、模态框 |
| `--shadow-focus` | `0 0 0 3px rgba(0,104,255,0.25)`    | Focus Ring   |

---

## 6. 布局 & 断点

### 6.1 响应式断点

> 项目使用 **max-width** 方向断点（大屏默认，小屏覆盖）。

| 前缀             | 条件     | 典型设备    |
| ---------------- | -------- | ----------- |
| _(默认，无前缀)_ | > 768px  | PC / 桌面   |
| `sm:`            | ≤ 768px  | 手机 / 小屏 |
| `md:`            | ≤ 992px  | 平板        |
| `lg:`            | ≤ 1024px | 小屏桌面    |
| `xl:`            | ≤ 1248px | 中屏桌面    |

```tsx
// 示例：PC 端 3 列，移动端 1 列
<div className="fsp-grid fsp-grid-cols-3 sm:fsp-grid-cols-1">{items}</div>
```

### 6.2 容器规格

| 类名                           | 最大宽度 | 水平边距                                    | 用途         |
| ------------------------------ | -------- | ------------------------------------------- | ------------ |
| `fsp-center-container`（默认） | 1200px   | < 375px: 12px / ≥375px: 16px / ≥768px: 24px | 标准页面容器 |
| `fsp-center-container-sm`      | 640px    | 16px                                        | 窄内容区     |
| `fsp-center-container-md`      | 768px    | 24px                                        | 中等内容区   |
| `fsp-center-container-lg`      | 1024px   | 32px                                        | 宽内容区     |
| `fsp-center-container-xl`      | 1200px   | 40px                                        | 超宽内容区   |

### 6.3 Section 工具类

```tsx
// 默认：PC 端 90px，移动端 24px
<div className='fsp-section-block'>
  {/* 模块内容 */}
</div>

// 自定义：格式为 [上边距-下边距]，单位 px
<div className='fsp-section-block-[80-60] sm:fsp-section-block-[32-24]'>
  {/* 模块内容 */}
</div>
```

### 6.4 网格系统

- 基于 12 列栅格
- 列间距：24px（桌面）/ 16px（移动）

---

## 7. 动效规范

### 7.1 过渡时长

| Token                | 值    | 用途             |
| -------------------- | ----- | ---------------- |
| `--duration-fast`    | 150ms | 按钮状态切换     |
| `--duration-normal`  | 300ms | 颜色、透明度变化 |
| `--duration-slow`    | 500ms | 位置移动动画     |
| `--duration-slower`  | 600ms | 变形动画         |
| `--duration-marquee` | 40s   | 跑马灯无限滚动   |

### 7.2 缓动函数

| 名称          | 值                          | 用途                |
| ------------- | --------------------------- | ------------------- |
| `ease-in-out` | `cubic-bezier(0.4,0,0.2,1)` | 位置移动            |
| `linear`      | `linear`                    | 匀速滚动（marquee） |

### 7.3 常用动画模式

1. **Marquee（跑马灯）**：`translateX(0 → -50%)`，`40s linear infinite`，悬停暂停
2. **状态切换**：`transform 0.5s` 平滑形变
3. **性能优化**：`will-change: transform` 用于持续动画元素

---

## 8. 组件模式

### 8.1 Banner（首屏横幅）

**默认结构**：`一级标题 + 副标题 + 按钮区 + 主图`

| 元素            | 规范                                                                                  |
| --------------- | ------------------------------------------------------------------------------------- |
| 一级标题        | `fsp-text-d1` / `fsp-text-d2` / `fsp-text-h1`，字重 600，颜色 text-primary            |
| 副标题          | `fsp-text-b1` / `fsp-text-s4`，颜色 text-secondary，字重 400～500                     |
| 标题→副标题间距 | PC `fsp-mb-[24px]` ～ `fsp-mb-[40px]`，Mobile `sm:fsp-mb-[8px]` ～ `sm:fsp-mb-[16px]` |
| 副标题→按钮间距 | PC `fsp-mb-[40px]` ～ `fsp-mb-[60px]`，Mobile `sm:fsp-mb-[24px]`                      |
| 按钮区          | PC 横向排列，Mobile 纵向全宽；按钮间距 `fsp-gap-[16px]`                               |
| 主图            | PC 在右侧，Mobile 上下排列；尺寸明显大于普通配图                                      |

**居中布局（上下结构）**：

```tsx
<div className="fsp-section-block">
  <div className="fsp-center-container fsp-text-center">
    <h1 className="fsp-text-d1 fsp-text-text-text-primary fsp-mb-[40px] sm:fsp-mb-[16px]">{t('banner.title')}</h1>
    <p className="fsp-text-b1 fsp-text-text-text-secondary fsp-leading-[150%]">{t('banner.desc')}</p>
  </div>
</div>
```

**左右布局（左文右图）**：

```tsx
<div className="fsp-section-block">
  <div className="fsp-center-container fsp-flex fsp-items-center fsp-justify-between fsp-gap-[48px] sm:fsp-flex-col">
    <div className="fsp-flex-1">
      <h1 className="fsp-text-d2 fsp-text-text-text-primary fsp-mb-[16px]">{t('banner.title')}</h1>
      <p className="fsp-text-s4 fsp-text-text-text-secondary fsp-leading-[150%]">{t('banner.desc')}</p>
    </div>
    <Image src={bannerImg} alt="banner" width={435} height={280} />
  </div>
</div>
```

**深色背景 Banner**：

```tsx
<div className="fsp-bg-bg-inverse-primary fsp-section-block">
  <div className="fsp-center-container fsp-text-center">
    <h1 className="fsp-text-d1 fsp-text-text-always-white fsp-mb-[40px]">{t('banner.title')}</h1>
  </div>
</div>
```

### 8.2 区块标题（Section Header）

**默认结构**：`区块标题 + 区块描述 + 区块内容`

| 元素          | 规范                                                                |
| ------------- | ------------------------------------------------------------------- |
| 区块标题      | `fsp-text-h2` / `fsp-text-h3`，字重 600                             |
| 区块描述      | 字号小于标题一级，颜色 text-secondary                               |
| 标题→内容间距 | PC `fsp-mb-[40px]`，Mobile `sm:fsp-mb-[16px]` ～ `sm:fsp-mb-[24px]` |

### 8.3 卡片（Card）

| 属性          | 规范                                                               |
| ------------- | ------------------------------------------------------------------ |
| 圆角          | `fsp-rounded-[20px]`（内容卡片）/ `fsp-rounded-[16px]`（容器卡片） |
| 内边距        | PC `fsp-p-[24px]`，Mobile `sm:fsp-p-[16px]`                        |
| 边框          | `fsp-border fsp-border-line-border-subtle`                         |
| 悬停阴影      | `hover:fsp-shadow-md`                                              |
| 列间距        | `fsp-gap-[24px] sm:fsp-gap-[16px]`                                 |
| PC 列数       | 2 或 3 列（`fsp-grid-cols-3`）                                     |
| Mobile 列数   | 1 列（`sm:fsp-grid-cols-1`）                                       |
| 标题→描述间距 | `fsp-mb-[8px]` ～ `fsp-mb-[12px]`                                  |

### 8.4 信息说明区（InfoSection）

**默认结构**：`区块标题 + 区块描述 + 多个说明项（小标题 + 描述文字）`

| 层级              | 间距                                            |
| ----------------- | ----------------------------------------------- |
| 模块上下留白      | PC 90px（`fsp-section-block`），Mobile 24px     |
| 标题和描述之间    | PC `fsp-mb-[40px]`，Mobile `sm:fsp-mb-[16px]`   |
| item 小标题→描述  | PC `fsp-mb-[12px]`，Mobile `sm:fsp-mb-[8px]`    |
| item 与 item 之间 | PC `fsp-gap-[24px]`，Mobile `sm:fsp-gap-[12px]` |

### 8.5 图文区（FeatureGrid / MediaSection）

| 属性         | 规范                                                   |
| ------------ | ------------------------------------------------------ |
| PC 布局      | 左右排列（左文右图）                                   |
| Mobile 布局  | 上下排列                                               |
| 图文 gap     | PC `fsp-gap-[24px]`（默认），强调型可扩大至 48px～88px |
| 图片圆角     | `fsp-rounded-[20px]`                                   |
| 图片位置     | PC 在右侧；Mobile 排到文字下面或上面                   |
| 标题下方间距 | PC `fsp-mb-[40px]`，Mobile `sm:fsp-mb-[24px]`          |

### 8.6 新闻 / 文章列表

| 属性               | 规范                                          |
| ------------------ | --------------------------------------------- |
| PC 列数            | 2 或 3 列                                     |
| Mobile 列数        | 1 列                                          |
| 标题区→列表区间距  | PC `fsp-mb-[40px]`，Mobile `sm:fsp-mb-[24px]` |
| 单条 item 内部 gap | `fsp-gap-[8px]` ～ `fsp-gap-[12px]`           |
| 摘要行数           | 最多 2 行（`fsp-line-clamp-2`）               |
| 时间/作者/标签     | 使用 text-secondary 或 text-tertiary 弱化显示 |

### 8.7 表格（DataTable）

| 属性           | 规范                                          |
| -------------- | --------------------------------------------- |
| 标题→内容间距  | PC `fsp-mb-[32px]`，Mobile `sm:fsp-mb-[24px]` |
| 单元格 padding | 上下 16px，左右 20px                          |
| Mobile 响应    | 优先保证可横向滚动，不强行压缩列              |

### 8.8 时间线 / 步骤流（Timeline）

**节点结构**：`圆点 + 连接线 + 右侧标题 + 描述`

| 属性                | 规范                                 |
| ------------------- | ------------------------------------ |
| 标题→时间线内容间距 | PC `fsp-mb-[40px]`                   |
| 节点列和内容列 gap  | `fsp-gap-[16px]` ～ `fsp-gap-[24px]` |
| 节点上下留白        | `fsp-py-[32px]`                      |

### 8.9 免责声明 / 提示框（DisclaimerBox）

| 属性          | 规范                                                             |
| ------------- | ---------------------------------------------------------------- |
| 圆角          | `fsp-rounded-[20px]`                                             |
| 内边距        | PC `fsp-p-[24px]`，Mobile `sm:fsp-p-[16px]` ～ `sm:fsp-p-[24px]` |
| 标题→正文间距 | PC `fsp-mb-[16px]`，Mobile `sm:fsp-mb-[8px]`                     |

### 8.10 按钮（Button）

| 类型         | 规范                                                                                     |
| ------------ | ---------------------------------------------------------------------------------------- |
| Primary      | `fsp-bg-function-brand fsp-text-text-always-white hover:fsp-bg-function-brand-active`    |
| Soft         | `fsp-bg-cmpt-button-soft fsp-text-text-text-primary hover:fsp-bg-cmpt-button-soft-hover` |
| 高度         | PC `fsp-h-[56px]`，Mobile `sm:fsp-h-[44px]`                                              |
| 水平内边距   | PC `fsp-px-[32px]`，Mobile `sm:fsp-px-[24px]`                                            |
| 圆角（标准） | `fsp-rounded-[8px]`                                                                      |
| 圆角（胶囊） | `fsp-rounded-full`                                                                       |
| 字重         | `fsp-font-bold`（700）                                                                   |

### 8.11 进度条（Progress）

- 轨道圆角：`--radius-lg`（12px）
- 指示点圆角：`--radius-xs`（2px）

### 8.12 导航 / 返回栏

- 顶部固定：z-index `--z-bar`（100）
- 悬浮导航 Tab：z-index `--z-sticky`（90）

---

## 9. Tailwind 颜色类命名规则

颜色 token 命名规律（Figma → CSS → Tailwind）：

```
Figma: Bg/Primary          → CSS: --color-bg-primary          → Tailwind: fsp-bg-bg-primary
Figma: Text/Text-Primary   → CSS: --color-text-text-primary   → Tailwind: fsp-text-text-text-primary
Figma: Line/Border-Subtle  → CSS: --color-line-border-subtle  → Tailwind: fsp-border-line-border-subtle
```

**常用代码速查**：

```tsx
// 背景
<div className='fsp-bg-bg-primary'>页面背景</div>
<div className='fsp-bg-bg-secondary'>卡片背景</div>
<div className='fsp-bg-bg-inverse-primary'>深色背景</div>

// 文字
<p className='fsp-text-text-text-primary'>主要文字</p>
<p className='fsp-text-text-text-secondary'>次级文字</p>
<span className='fsp-text-text-text-error'>错误提示</span>
<span className='fsp-text-text-always-white'>始终白色</span>

// 按钮
<button className='fsp-bg-function-brand fsp-text-text-always-white hover:fsp-bg-function-brand-active'>
  主按钮
</button>
<button className='fsp-bg-cmpt-button-soft fsp-text-text-text-primary hover:fsp-bg-cmpt-button-soft-hover'>
  次级按钮
</button>

// 交易颜色
<span className='fsp-text-function-trade-buy'>+2.58%</span>
<span className='fsp-text-function-trade-sell'>-1.23%</span>
<div className='fsp-bg-function-trade-buy-soft fsp-text-function-trade-buy'>买入区域</div>

// 边框
<div className='fsp-border fsp-border-line-border-subtle fsp-rounded-[16px]'>卡片</div>
<hr className='fsp-border-line-divider-divider' />

// 排版
<h1 className='fsp-text-h1 fsp-text-text-text-primary'>标题（自动响应式）</h1>
<p className='fsp-text-b5 fsp-leading-[150%]'>标准正文</p>
<small className='fsp-text-b8 fsp-text-text-text-secondary'>辅助说明</small>
```

---

## 10. 关键参考文件

### 布局工具

- `src/components/TSTGridV5/index.css`
- `src/components/TSTGridV5/SectionBlock/index.tsx`

### 低代码组件

- `src/components/LowCodeComponents/InfoSection/index.tsx`
- `src/components/LowCodeComponents/ContentBlock/index.tsx`
- `src/components/LowCodeComponents/FeatureGrid/index.tsx`
- `src/components/LowCodeComponents/MediaSection/index.tsx`
- `src/components/LowCodeComponents/ArticleGrid/index.tsx`
- `src/components/LowCodeComponents/NewsGrid/index.tsx`
- `src/components/LowCodeComponents/CompareCard/index.tsx`
- `src/components/LowCodeComponents/DataTable/index.tsx`
- `src/components/LowCodeComponents/Timeline/index.tsx`
- `src/components/LowCodeComponents/DisclaimerBox/index.tsx`

### Banner 实现参考

- `src/source/features/_components/Banner/index.tsx`
- `src/source/community/_components/Banner/index.tsx`
- `src/source/proof-of-reserves/components/Banner/index.tsx`
- `src/source/officialverify/_components/Banner/index.tsx`
