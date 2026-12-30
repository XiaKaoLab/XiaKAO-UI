# 实验室工作台风格指南

让人先看清测量对象、当前读数和下一步操作。用冷色底、细分隔线和紧凑的工具条划分区域，把最大的连续空间留给图表或工作画布。

## 布局与层次

- **顶部**放工作台名称和全局设置。下方工具条靠左放通道、量程和显示模式，右侧显示数据来源与采样状态。
- **中部**让图表和读数共用一个面板，用 1px 分隔线区分。宽屏把读数放在右侧，窄屏移到图表下方。工具条允许换行，保留系统文字缩放。
- **操作区**只突出一个主动作。次要操作用轻按钮，参数按需展开。停止、取消、故障和操作结果保持可见。阴影留给浮动工具和弹窗。

## 明暗配色

`UiProvider` 顶层默认浅色，传入 `theme="dark"` 切到深色。嵌套时默认继承。独立使用 CSS 时加载 `@xiakaolab/ui/theme.css`，把 `xk-theme` 类加到容器上，深色再加 `data-theme="dark"`。容器自行设置背景和文字色。

| 用途 | CSS 变量 | 浅色 | 深色 |
| --- | --- | --- | --- |
| 页面底色 | `--c-surface` | `#eef2f7` | `#0e1f3d` |
| 工作面板 | `--c-surface-card` | `#ffffff` | `#142a4d` |
| 内嵌区域 | `--c-surface-inset` | `#e1e7f0` | `#0a1830` |
| 正文与读数 | `--c-ink` | `#0e1f3d` | `#dce6f2` |
| 次级标题 | `--c-ink-secondary` | `#3d5478` | `#9db2d4` |
| 单位与辅助文字 | `--c-ink-muted` | `#4f6583` | `#96abcd` |
| 主动作与选中项 | `--c-accent` | `#1e5bb8` | `#f5a524` |
| 主按钮文字 | `--c-accent-ink` | `#ffffff` | `#0e1f3d` |
| 成功 | `--c-success` | `#176f62` | `#4ecdc4` |
| 注意 | `--c-warning` | `#8b5811` | `#ffc857` |
| 危险 | `--c-danger` | `#bc2525` | `#ff6b6b` |
| 分隔线 | `--c-edge` | `rgb(14 31 61 / 10%)` | `rgb(220 230 242 / 8%)` |

自定义主色时同步核对 `--c-accent-ink` 和 `--c-accent-soft`。深色下主色与警告色都偏暖，状态应写清“采样中”“输入超量程”等具体含义。

## 字体与尺寸

- 正文用 `--font-sans`，标题用 `--font-display`，数值和刻度用 `--font-mono`。优先使用 IBM Plex Sans / Mono，中文回退到苹方、微软雅黑等系统字体。正文和按钮字重 400，标题 500。
- 根字号为 16px 时，`--text-micro` 为 11–12px，适合简短标记。按钮用 `--text-xs`（12–13px），紧凑正文用 `--text-sm`（13–14px），段落可用 `--text-base`（14–16px）。正文行高 1.5。
- 间距以 `--ui-space`（4px）为基准。控件圆角 8px，面板圆角 12px。主要操作至少留出 44 × 44px，频繁触控优先 48 × 48px。只读胶囊可紧凑到 26px 高。

## 控件与反馈

| 需要做的事 | 推荐组合 |
| --- | --- |
| 选择通道或量程 | `SelectMenu` 在入口下展开单选列表。等待外部确认时保留已确认值，设置 `busy`。 |
| 对比两三种模式 | `ModeSwitch` 直接展示互斥选项，保留键盘焦点与选中样式。 |
| 组织工具和状态 | `Capsule` 聚合相关操作，`IconButton` 提供可读的 `label`。用 `InfoCapsule` 显示只读状态。 |
| 提交与确认 | `Button` 提交期间设为 `loading`，有明确后果的操作用 `Dialog` 写出影响范围和取消入口。 |
| 显示进度 | 只在收到有效百分数后显示 `ProgressMeter`。总量未知时直接说明“等待首帧”或“正在采集”。 |

### 触控与动效

按住操作使用 `usePressHold`，把结束逻辑放在 `onRelease`。拖动只在拖柄上限制默认触控，保留外层滚动。菜单淡入用 `UI_MOTION.popover`（160ms），内容入场用 `Reveal`（200ms、6px）。自定义动效读取 `useUiMotion().reduced`，需要减少动态效果时使用 `UI_MOTION.instant`。停止、取消及状态反馈立即处理。

### 图表与读数

用 `--c-canvas-grid`、`--c-canvas-grid-major` 和 `--c-canvas-grid-axis` 分别绘制细网格、主网格和基准轴。标明单位和时间范围，用图例与线宽区分原始值和滤波值。实时采样直接绘制，缺测处断线。切换量程保留原始样本，游标读数与整窗统计分开标注。

## 示例 · 切换测量通道

下例用 `null` 标记缺测，保留有效的零值。把两个片段分别放到 React 模块和页面样式中。

```tsx
import { useState } from "react";
import { InfoCapsule, SelectMenu, UiProvider } from "@xiakaolab/ui";
import "@xiakaolab/ui/style.css";

const options = [{ value: "a", label: "通道 A" }, { value: "b", label: "通道 B" }];

export function Meter({ volts }: { volts: Record<string, number | null> }) {
  const [channel, select] = useState("a");
  const value = volts[channel];
  return (
    <UiProvider className="meter" theme="dark">
      <SelectMenu label="测量通道" options={options} value={channel} onChange={select} />
      {typeof value === "number" && Number.isFinite(value)
        ? <output>{value.toFixed(3)} V</output>
        : <InfoCapsule tone="warning">暂无读数</InfoCapsule>}
    </UiProvider>
  );
}
```

```css
.meter {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: calc(3 * var(--ui-space));
  padding: calc(4 * var(--ui-space));
  background: var(--c-surface-card);
  border: 1px solid var(--c-edge);
  border-radius: var(--ui-radius-panel);
}
.meter output {
  font: 500 var(--text-xl) / 1.4 var(--font-mono);
  font-variant-numeric: tabular-nums;
}
```
