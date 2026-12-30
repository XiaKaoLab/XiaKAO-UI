// 机器人持有工具图标：左上角组合任意画布或设计工具图标。
// Created on 2026-10-18; Updated on 2026-12-30
// @author: https://github.com/Linmoqian
import type { ReactNode } from "react";
import { Bot } from "lucide-react";
import styles from "./RobotTool.module.css";

export interface RobotToolProps {
  tool: ReactNode;
  toolLabel: string;
  size?: number;
  className?: string;
}

export function RobotTool({
  tool,
  toolLabel,
  size = 36,
  className,
}: RobotToolProps) {
  const label = `机器人正拿着${toolLabel}`;
  return (
    <span
      className={[styles.root, className].filter(Boolean).join(" ")}
      style={{ fontSize: size }}
      role="img"
      aria-label={label}
      title={label}
    >
      <Bot className={styles.robot} aria-hidden="true" strokeWidth={1.8} />
      <span className={styles.tool} aria-hidden="true">
        {tool}
      </span>
    </span>
  );
}
