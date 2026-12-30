# 交互

## 按住

```tsx
const hold = usePressHold({ onPress: beginPreview, onRelease: endPreview });
return <Button {...hold.bind}>{hold.pressed ? "预览中" : "按住预览"}</Button>;
```

指针、Enter 和空格均可触发。只有发起操作的指针或按键能够结束按住操作，其他按键和触点不会抢占。将不可用状态传给钩子的 `disabled`，以便它能及时通知释放。

## 拖动

`useBoundedDrag({ position, bounds, grid, onChange })` 返回 `bind` 和 `dragging`。将 `bind` 展开到可聚焦的拖柄上，拖柄设置 `touch-action: none`，外部滚动区保留默认行为。位置与边界用 CSS 像素表示。方向键与指针共用 `constrainPoint`，先对齐网格，再限制在给定的 `left`、`right`、`top` 和 `bottom` 内。

拖动期间仅接收发起拖动的指针。按住和拖动都会在取消、失去指针捕获、失焦、页面隐藏、禁用或卸载时清理当前操作。

## 浮层

`useAdaptivePopover(open, insetLeft, origin)` 返回 `anchorRef`、`panelRef`、`style` 与 `placement`。将两个 ref 分别绑定到锚点与浮层，给浮层应用 `style` 和 `overflow-y: auto`。

- `origin="anchor"` 以相对定位的锚点为原点，浮层使用绝对定位。
- `origin="viewport"` 使用视口坐标，适用于固定定位的浮层。

可给祖先添加 `data-popover-boundary`，限制浮层的可见范围。只需计算坐标时使用 `adaptivePopoverPosition(anchor, bounds, contentHeight)`。
