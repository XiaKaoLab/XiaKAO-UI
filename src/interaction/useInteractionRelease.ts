// 按住与拖动共用的指针捕获清理、页面失焦和中断处理。
// Created on 2026-12-30
// @author: https://github.com/Linmoqian
import { useLayoutEffect } from "react";

export interface CapturedPointer {
  target: HTMLElement;
  pointer: number;
}

export function releaseCapture({ target, pointer }: CapturedPointer) {
  if (target.hasPointerCapture?.(pointer)) target.releasePointerCapture(pointer);
}

export function useInteractionRelease(disabled: boolean, release: () => void) {
  useLayoutEffect(() => {
    if (disabled) release();
  }, [disabled, release]);
  useLayoutEffect(() => {
    const visibility = () => {
      if (document.visibilityState === "hidden") release();
    };
    window.addEventListener("blur", release);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      window.removeEventListener("blur", release);
      document.removeEventListener("visibilitychange", visibility);
      release();
    };
  }, [release]);
}
