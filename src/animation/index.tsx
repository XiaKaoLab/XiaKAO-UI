// 内容入场与布局过渡共享动效参数，减少动画时直接显示最终状态。
// Created on 2026-10-18; Updated on 2026-12-30
// @author: https://github.com/Linmoqian
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { UI_MOTION } from "./motion.js";
import { useUiSettings } from "../UiProvider.js";

export { UI_MOTION };

export function useUiMotion() {
  const { reducedMotion } = useUiSettings();
  const systemReduced = useReducedMotion();
  const reduced = Boolean(systemReduced || reducedMotion);
  return {
    reduced,
    enter: reduced ? UI_MOTION.instant : UI_MOTION.reveal,
    layout: reduced ? UI_MOTION.instant : UI_MOTION.selection,
  };
}
export interface RevealProps {
  children: ReactNode;
  className?: string;
}
export function Reveal({ children, className }: RevealProps) {
  const setting = useUiMotion();
  return (
    <motion.div
      className={className}
      initial={setting.reduced ? false : { opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={setting.enter}
    >
      {children}
    </motion.div>
  );
}
