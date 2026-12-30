# 动效

`Reveal` 在挂载时淡入并向上移动 6px。菜单使用 `UI_MOTION.popover` 的 160ms 淡入，内容使用 `UI_MOTION.reveal` 的 200ms 入场。选择指示器可以复用 `UI_MOTION.selection`。

在自定义组件中调用 `useUiMotion()`，从返回值读取 `reduced`、`enter` 和 `layout`。系统偏好减少动画或任一上层 Provider 开启 `reduceMotion` 时，后两项会切换到 `UI_MOTION.instant`，此时可将入场初态设为 `false`。

操作回调即时触发。实时数据直接更新，避免过渡影响读数。
