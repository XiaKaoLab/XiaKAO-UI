// 指针、键盘与浮层定位入口。
// Created on 2026-10-18; Updated on 2026-12-30
// @author: https://github.com/Linmoqian
export { usePressHold, type PressHoldOptions } from "./usePressHold.js";
export {
  useAdaptivePopover,
  adaptivePopoverPosition,
  type Rect as PopoverRect,
  type Placement as PopoverPlacement,
  type Layout as PopoverLayout,
} from "./useAdaptivePopover.js";
export {
  useBoundedDrag,
  constrainPoint,
  type BoundedDragOptions,
  type DragPoint,
  type DragBounds,
} from "./useBoundedDrag.js";
