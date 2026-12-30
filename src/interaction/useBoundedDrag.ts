// 可控拖动与网格吸附，方向键与指针使用相同的边界约束。
// Created on 2026-10-18; Updated on 2026-12-30
// @author: https://github.com/Linmoqian
import {
  useCallback,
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

export interface DragPoint {
  x: number;
  y: number;
}
export interface DragBounds {
  left: number;
  right: number;
  top: number;
  bottom: number;
}
export function constrainPoint(
  point: DragPoint,
  bounds: DragBounds,
  grid = 0,
): DragPoint {
  if (
    ![
      point.x,
      point.y,
      bounds.left,
      bounds.right,
      bounds.top,
      bounds.bottom,
      grid,
    ].every(Number.isFinite) ||
    bounds.left > bounds.right ||
    bounds.top > bounds.bottom ||
    grid < 0
  )
    throw new Error("拖动边界必须为有效有限数值");
  const snap = (value: number) =>
    grid ? Math.round(value / grid) * grid : value;
  return {
    x: Math.max(bounds.left, Math.min(bounds.right, snap(point.x))),
    y: Math.max(bounds.top, Math.min(bounds.bottom, snap(point.y))),
  };
}
export interface BoundedDragOptions {
  position: DragPoint;
  bounds: DragBounds;
  onChange: (position: DragPoint) => void;
  grid?: number;
  disabled?: boolean;
}

export function useBoundedDrag({
  position,
  bounds,
  onChange,
  grid = 0,
  disabled = false,
}: BoundedDragOptions) {
  const start = useRef<CapturedPointer & {
    client: DragPoint;
    origin: DragPoint;
  } | null>(null);
  const [dragging, setDragging] = useState(false);
  const release = useCallback(() => {
    const source = start.current;
    if (!source) return;
    start.current = null;
    releaseCapture(source);
    setDragging(false);
  }, []);
  useInteractionRelease(disabled, release);
  const releasePointer = (event: PointerEvent<HTMLElement>) => {
    if (start.current?.pointer === event.pointerId) release();
  };
  return {
    dragging: dragging && !disabled,
    bind: {
      tabIndex: disabled ? -1 : 0,
      onPointerDown: (event: PointerEvent<HTMLElement>) => {
        if (event.button !== 0 || event.isPrimary === false || disabled || start.current) return;
        event.preventDefault();
        event.currentTarget.focus();
        event.currentTarget.setPointerCapture?.(event.pointerId);
        start.current = {
          target: event.currentTarget,
          pointer: event.pointerId,
          client: { x: event.clientX, y: event.clientY },
          origin: position,
        };
        setDragging(true);
      },
      onPointerMove: (event: PointerEvent<HTMLElement>) => {
        const active = start.current;
        if (!active || disabled || event.pointerId !== active.pointer) return;
        onChange(
          constrainPoint(
            {
              x: active.origin.x + event.clientX - active.client.x,
              y: active.origin.y + event.clientY - active.client.y,
            },
            bounds,
            grid,
          ),
        );
      },
      onPointerUp: releasePointer,
      onPointerCancel: releasePointer,
      onLostPointerCapture: releasePointer,
      onBlur: release,
      onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
        const directions: Record<string, DragPoint> = {
          ArrowLeft: { x: -1, y: 0 },
          ArrowRight: { x: 1, y: 0 },
          ArrowUp: { x: 0, y: -1 },
          ArrowDown: { x: 0, y: 1 },
        };
        const direction = directions[event.key];
        if (!direction || disabled || start.current) return;
        event.preventDefault();
        const step = grid || (event.shiftKey ? 20 : 5);
        onChange(
          constrainPoint(
            {
              x: position.x + direction.x * step,
              y: position.y + direction.y * step,
            },
            bounds,
            grid,
          ),
        );
      },
    },
  };
}
