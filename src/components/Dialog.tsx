// 原生模态弹窗：浏览器管理焦点圈定、Esc和关闭后焦点恢复。
// Created on 2026-10-18; Updated on 2026-12-30
// @author: https://github.com/Linmoqian
import { useId, useLayoutEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { Reveal } from "../animation/index.js";
import { IconButton } from "./Button.js";
import styles from "./components.module.css";

export interface DialogProps {
  open: boolean;
  title: string;
  children: ReactNode;
  onOpenChange: (open: boolean) => void;
}

export function Dialog({
  open,
  title,
  children,
  onOpenChange,
}: DialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useLayoutEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (open && !node.open) node.showModal();
    if (!open && node.open) node.close();
  }, [open]);
  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onOpenChange(false);
      }}
      onClose={(event) => {
        // 原生 close 事件异步派发，期间可能已经再次打开。
        if (open && !event.currentTarget.open) onOpenChange(false);
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const { left, top, right, bottom } = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < left || event.clientX >= right ||
          event.clientY < top || event.clientY >= bottom
        ) onOpenChange(false);
      }}
    >
      {open && (
        <Reveal>
          <header>
            <h2 id={titleId}>{title}</h2>
            <IconButton
              label="关闭弹窗"
              icon={<X size={18} />}
              onClick={() => onOpenChange(false)}
            />
          </header>
          <div className={styles.dialogBody}>{children}</div>
        </Reveal>
      )}
    </dialog>
  );
}
