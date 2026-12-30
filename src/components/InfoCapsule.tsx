// 信息胶囊以细边框、语义色和可选图标展示只读状态。
// Created on 2026-10-18; Updated on 2026-12-30
// @author: https://github.com/Linmoqian
import type { ReactNode } from "react";
import styles from "./Pills.module.css";

export interface InfoCapsuleProps {
  children: ReactNode;
  tone?: "neutral" | "accent" | "success" | "warning" | "danger";
  icon?: ReactNode;
}

export function InfoCapsule({
  children,
  tone = "neutral",
  icon,
}: InfoCapsuleProps) {
  return (
    <span className={styles.info} data-tone={tone}>
      {icon && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      {children}
    </span>
  );
}
