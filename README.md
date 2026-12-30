# XiaKAO UI

一套面向实验室工作台的 React 组件和蓝图主题。工具条容纳通道、量程和模式，主画布留给曲线和读数。浅色使用冷白纸面与蓝色墨线，深色使用靛蓝底和琥珀色选中态。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/workbench-dark.png">
  <img src="docs/workbench.png" alt="信号工作台，展示采样曲线、低通对照、游标读数和回放工具条">
</picture>

[浅色预览](docs/workbench.png) · [深色预览](docs/workbench-dark.png) · [风格指南](docs/style-guide.md) · [工作台源码](examples/workbench/main.tsx)

## 先体验

在仓库根目录用 Node.js 22 或更高版本运行以下命令，打开终端给出的本机地址。

```sh
npm ci
npm run dev
```

[信号工作台](examples/workbench/README.md)在内存生成两路信号。切换通道、量程和低通对照，拖动游标查看读数，或打开右上角「组件用法」复制示例。无需连接仪器。

## 接入 React

在已有 React 18.3 或 19 项目中通过 Git 安装。包名为 `@xiakaolab/ui`，使用 ESM 和 TypeScript 声明。仓库的 `prepare` 会构建分发文件。需要固定版本时把 `#main` 换成提交哈希。

```sh
npm install "git+https://github.com/XiaKaoLab/XiaKAO-UI.git#main"
```

在应用入口导入一次完整样式。将 `UiProvider` 放在需要统一外观的区域，外部页面保留自己的样式。

```tsx
import { useState } from "react";
import { UiProvider, SelectMenu, InfoCapsule, Capsule } from "@xiakaolab/ui";
import "@xiakaolab/ui/style.css";

export function Channels() {
  const [value, select] = useState("a");
  return (
    <UiProvider theme="light">
      <Capsule label="信号来源">
        <SelectMenu
          label="测量通道"
          value={value}
          onChange={select}
          options={[
            { value: "a", label: "通道 A" },
            { value: "b", label: "通道 B" },
          ]}
        />
        <InfoCapsule tone="accent">示例数据</InfoCapsule>
      </Capsule>
    </UiProvider>
  );
}
```

如果应用禁止依赖安装脚本，在本仓库运行 `npm ci`、`npm run build`、`npm pack --ignore-scripts`，再在应用中安装生成的 `.tgz` 文件。

## 只使用 CSS

可直接复制 [theme.css](src/theme.css)，也可以从包导入 `@xiakaolab/ui/theme.css`。变量只在 `.xk-theme` 内生效。省略 `data-theme` 为浅色。字体使用本地字体栈。

```html
<section class="xk-theme instrument" data-theme="dark">
  <output>0.000 V</output>
</section>
```

```css
.instrument {
  background: var(--c-surface);
  color: var(--c-ink);
  padding: calc(4 * var(--ui-space));
  font: var(--text-base) / 1.5 var(--font-mono);
}
```

## 复用入口

| 模块 | 可用内容 |
| --- | --- |
| [组件与用法](src/components/README.md) | Button、IconButton、Capsule、InfoCapsule、SelectMenu、ModeSwitch、ProgressMeter、Dialog、RobotTool |
| [主题与覆盖](src/README.md) | UiProvider、useUiSettings、light / dark / inherit、局部变量覆盖 |
| [交互](src/interaction/README.md) | usePressHold、useBoundedDrag、constrainPoint、useAdaptivePopover、adaptivePopoverPosition |
| [动效](src/animation/README.md) | Reveal、UI_MOTION、useUiMotion、系统与应用级减少动效 |

控件上报操作意图。数据采集、权限、请求确认和故障处理由宿主维护。未知进度传 `null`，真实零进度传 `0`。

## 构建

| 命令 | 产出 |
| --- | --- |
| `npm run check` | 检查源码和示例类型 |
| `npm run build` | `dist/index.js`、类型声明、完整 `style.css` 和独立 `theme.css` |
| `npm run build:demo` | `examples/workbench/dist/` 中可独立托管的静态示例 |
