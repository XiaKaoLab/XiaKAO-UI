// 胶囊共享边界与间距。
// Created on 2026-10-18; Updated on 2026-12-30
// @author: https://github.com/Linmoqian
import type { ReactNode } from "react";
import styles from "./components.module.css";

export interface CapsuleProps {
  label: string;
  children: ReactNode;
}

export function Capsule({
  label,
  children,
}: CapsuleProps) {
  return (
    <div role="toolbar" aria-label={label} className={styles.capsule}>
      {children}
    </div>
  );
}
