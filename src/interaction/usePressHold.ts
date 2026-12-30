// 按住交互：指针、键盘、取消、失焦、禁用和卸载共用一次释放语义。
// Created on 2026-10-18; Updated on 2026-12-30
// @author: https://github.com/Linmoqian
import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent,
  type KeyboardEvent,
} from "react";
import {
  releaseCapture,
  useInteractionRelease,
  type CapturedPointer,
} from "./useInteractionRelease.js";

type PressSource = CapturedPointer | { key: string };

export interface PressHoldOptions {
  onPress: () => void;
  onRelease: () => void;
  disabled?: boolean;
}

export function usePressHold({
  onPress,
  onRelease,
  disabled = false,
}: PressHoldOptions) {
  const [pressed, setPressed] = useState(false);
  const active = useRef<PressSource | null>(null);
  const callbacks = useRef({ onPress, onRelease, disabled });
  useLayoutEffect(() => {
    callbacks.current = { onPress, onRelease, disabled };
  }, [onPress, onRelease, disabled]);
  const release = useCallback(() => {
    const source = active.current;
    if (!source) return;
    active.current = null;
    if ("pointer" in source) releaseCapture(source);
    setPressed(false);
    callbacks.current.onRelease();
  }, []);
  useInteractionRelease(disabled, release);

  const press = (source: PressSource) => {
    if (callbacks.current.disabled || active.current) return;
    if ("pointer" in source) source.target.setPointerCapture?.(source.pointer);
    active.current = source;
    setPressed(true);
    callbacks.current.onPress();
  };
  const releasePointer = (event: PointerEvent<HTMLButtonElement>) => {
    const source = active.current;
    if (source && "pointer" in source && source.pointer === event.pointerId) release();
  };
  return {
    pressed,
    bind: {
      "aria-pressed": pressed,
      disabled,
      onPointerDown: (event: PointerEvent<HTMLButtonElement>) => {
        if (event.button !== 0 || event.isPrimary === false || disabled) return;
        press({ target: event.currentTarget, pointer: event.pointerId });
      },
      onPointerUp: releasePointer,
      onPointerCancel: releasePointer,
      onLostPointerCapture: releasePointer,
      onBlur: release,
      onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => {
        if (![" ", "Enter"].includes(event.key)) return;
        event.preventDefault();
        if (!event.repeat) press({ key: event.code || event.key });
      },
      onKeyUp: (event: KeyboardEvent<HTMLButtonElement>) => {
        if (![" ", "Enter"].includes(event.key)) return;
        event.preventDefault();
        const source = active.current;
        if (source && "key" in source && source.key === (event.code || event.key)) release();
      },
    },
  };
}
