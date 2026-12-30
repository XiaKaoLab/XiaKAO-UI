// 附着浮层、内容入场和选择反馈的共享参数。
// Created on 2026-10-01; Updated on 2026-12-30
// @author: https://github.com/Linmoqian
import type { Transition } from "motion/react";

export const UI_MOTION = {
  popover: { duration: 0.16, ease: "easeOut" } satisfies Transition,
  reveal: { duration: 0.2, ease: [0.16, 1, 0.3, 1] } satisfies Transition,
  selection: {
    type: "spring",
    stiffness: 350,
    damping: 28,
  } satisfies Transition,
  instant: { duration: 0 } satisfies Transition,
};
