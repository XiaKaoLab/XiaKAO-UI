// 附着浮层按可见边界选择方向和尺寸，跟随窗口、锚点与内容变化。
// Created on 2026-10-21; Updated on 2026-12-30
// @author: https://github.com/Linmoqian
import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";

export type Rect = { left: number; top: number; right: number; bottom: number };
export type Placement = "bottom" | "top" | "right" | "left";
export type Layout = { left: number; top: number; width: number; maxHeight: number; placement: Placement };

export function adaptivePopoverPosition(anchor: Rect, bounds: Rect, contentHeight: number): Layout {
  const gap = 8;
  const width = Math.max(0, Math.min(320, bounds.right - bounds.left));
  const height = Math.min(contentHeight, 560);
  const candidates: { placement: Placement; width: number; height: number }[] = [
    { placement: "bottom", width, height: bounds.bottom - anchor.bottom - gap },
    { placement: "top", width, height: anchor.top - bounds.top - gap },
    { placement: "right", width: Math.min(width, bounds.right - anchor.right - gap), height: bounds.bottom - bounds.top },
    { placement: "left", width: Math.min(width, anchor.left - bounds.left - gap), height: bounds.bottom - bounds.top },
  ];
  // 避免把表单挤成不可操作的细条；同等可见面积优先上下附着。
  const usable = candidates.filter(item => item.width >= Math.min(240, width) && item.height >= 96);
  const best = usable.reduce<(typeof candidates)[number] | undefined>((previous, item) =>
    !previous || item.width * Math.min(height, item.height) > previous.width * Math.min(height, previous.height)
      ? item : previous, undefined);
  const placement = best?.placement ?? "bottom";
  const panelWidth = best?.width ?? width;
  const maxHeight = Math.max(0, Math.min(height, best?.height ?? bounds.bottom - bounds.top));
  let left = anchor.left;
  let top = placement === "top" ? anchor.top - gap - maxHeight : anchor.bottom + gap;
  if (placement === "right" || placement === "left") {
    left = placement === "right" ? anchor.right + gap : anchor.left - gap - panelWidth;
    top = anchor.top;
  }
  return {
    left: Math.max(bounds.left, Math.min(bounds.right - panelWidth, left)),
    top: Math.max(bounds.top, Math.min(bounds.bottom - maxHeight, top)),
    width: panelWidth, maxHeight, placement,
  };
}

export function useAdaptivePopover(open: boolean, insetLeft = 0, origin: "anchor" | "viewport" = "anchor") {
  const anchorRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [layout, setLayout] = useState<Layout>();
  const updateRef = useRef<(() => void) | undefined>(undefined);

  useLayoutEffect(() => {
    if (!open) return;
    const anchor = anchorRef.current;
    const panel = panelRef.current;
    if (!anchor || !panel) return;
    const boundary = anchor.closest("[data-popover-boundary]");
    const update = () => {
      const viewport = window.visualViewport;
      const viewportLeft = viewport?.offsetLeft ?? 0;
      const viewportTop = viewport?.offsetTop ?? 0;
      const edge = boundary?.getBoundingClientRect();
      const rect = anchor.getBoundingClientRect();
      const bounds = {
        left: Math.max(viewportLeft, (edge?.left ?? viewportLeft) + insetLeft) + 8,
        top: Math.max(viewportTop, edge?.top ?? viewportTop) + 8,
        right: Math.min(viewportLeft + (viewport?.width ?? window.innerWidth), edge?.right ?? window.innerWidth) - 8,
        bottom: Math.min(viewportTop + (viewport?.height ?? window.innerHeight), edge?.bottom ?? window.innerHeight) - 8,
      };
      const next = adaptivePopoverPosition(rect, bounds, panel.scrollHeight + 2);
      if (origin === "anchor") {
        next.left -= rect.left;
        next.top -= rect.top;
      }
      setLayout(previous => previous && Object.keys(next).every(key =>
        previous[key as keyof Layout] === next[key as keyof Layout]) ? previous : next);
    };
    updateRef.current = update;
    update();
    const observer = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(update);
    observer?.observe(anchor);
    observer?.observe(panel);
    if (boundary) observer?.observe(boundary);
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    window.visualViewport?.addEventListener("resize", update);
    window.visualViewport?.addEventListener("scroll", update);
    return () => {
      updateRef.current = undefined;
      observer?.disconnect();
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
      window.visualViewport?.removeEventListener("resize", update);
      window.visualViewport?.removeEventListener("scroll", update);
    };
  }, [open, insetLeft, origin]);
  // 画布平移改变锚点位置但不改变尺寸，不能只依赖 ResizeObserver。
  useLayoutEffect(() => { if (open) updateRef.current?.(); });
  const style: CSSProperties = layout ? {
    left: layout.left, top: layout.top, width: layout.width, maxHeight: layout.maxHeight,
  } : { visibility: "hidden" };
  return { anchorRef, panelRef, style, placement: layout?.placement };
}
