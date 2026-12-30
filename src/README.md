# 源码导览

从 [index.ts](index.ts) 导入控件与类型。React 组件共用 [UiProvider](UiProvider.tsx) 的字体、主题和动画偏好。

| 位置 | 用途 |
| --- | --- |
| [theme.css](theme.css) | 不依赖 React 的蓝图配色、网格、排版和控件材质 |
| [tokens.module.css](tokens.module.css) | 将主题变量映射到组件的 `--x-*` 变量，限定键盘焦点与触控尺寸 |
| [components](components/README.md) | 按钮、胶囊、选择、进度和弹窗 |
| [animation](animation/README.md) | 内容入场、菜单与选择反馈 |
| [interaction](interaction/README.md) | 按住、拖动和附着浮层 |

## 三种主题用法

- 顶层 `<UiProvider>` 默认浅色。切换 `theme="dark"` 后，主题变量和原生控件配色一起更新。嵌套的 Provider 省略 `theme` 时继承上层。
- 已有宿主主题时，使用 `theme="inherit"`。组件从宿主读取 `--c-*`、`--ui-*` 和字体变量。未指定的组件色使用浅色默认值。
- 单独加载 `@xiakaolab/ui/theme.css`，在容器上设置 `class="xk-theme"`，深色时增加 `data-theme="dark"`。样式仅提供变量与 `color-scheme`，容器的背景、文字和网格由使用方选择。

自定义颜色时，在 Provider 的根元素或独立主题容器上覆盖变量。覆盖主色时同步确认文字色 `--c-accent-ink` 的可读性。

```css
.xk-theme.instrument[data-theme="light"] {
  --c-accent: #176f62;
  --c-accent-ink: #fff;
  --c-accent-soft: rgb(23 111 98 / 10%);
}

.instrument {
  background-color: var(--c-surface);
  color: var(--c-ink);
  font-family: var(--font-sans);
}
```
