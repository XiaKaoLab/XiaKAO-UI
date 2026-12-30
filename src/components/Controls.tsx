// 只读进度，区分未知值和实际零进度。
// Created on 2026-10-18; Updated on 2026-12-30
// @author: https://github.com/Linmoqian
import styles from "./components.module.css";

export interface ProgressMeterProps {
  label: string;
  value: number | null;
}

export function ProgressMeter({
  label,
  value,
}: ProgressMeterProps) {
  const progress = value !== null && Number.isFinite(value)
    ? Math.min(100, Math.max(0, value))
    : undefined;
  return (
    <div className={styles.progress}>
      <progress aria-label={label} value={progress} max={100} />
      <span>{progress === undefined ? "进度未知" : `${Math.round(progress)}%`}</span>
    </div>
  );
}
