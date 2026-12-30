// 按钮与图标按钮：统一触控尺寸、按压反馈、忙碌状态及可访问名称。
// Created on 2026-10-18; Updated on 2026-12-30
// @author: https://github.com/Linmoqian
import type { ReactNode, ButtonHTMLAttributes } from "react";
import { motion } from "motion/react";
import { LoaderCircle } from "lucide-react";
import { useUiMotion } from "../animation/index.js";
import styles from "./components.module.css";

export interface ButtonProps extends Pick<
  ButtonHTMLAttributes<HTMLButtonElement>,
  | "onPointerDown"
  | "onPointerUp"
  | "onPointerCancel"
  | "onLostPointerCapture"
  | "onKeyDown"
  | "onKeyUp"
  | "onBlur"
  | "aria-pressed"
  | "aria-label"
  | "title"
> {
  children?: ReactNode;
  icon?: ReactNode;
  variant?: "primary" | "neutral" | "danger";
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  className?: string;
}
export function Button({
  children,
  icon,
  variant = "neutral",
  disabled,
  loading,
  onClick,
  className = "",
  ...interaction
}: ButtonProps) {
  const setting = useUiMotion();
  return (
    <motion.button
      {...interaction}
      type="button"
      className={`${styles.button} ${className}`}
      data-variant={variant}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      onClick={onClick}
      whileTap={
        setting.reduced || disabled || loading ? undefined : { scale: 0.97 }
      }
      transition={setting.enter}
    >
      {loading ? (
        <LoaderCircle
          size={17}
          className={setting.reduced ? undefined : styles.spin}
          aria-hidden="true"
        />
      ) : (
        icon
      )}
      {children}
    </motion.button>
  );
}
export interface IconButtonProps {
  label: string;
  icon: ReactNode;
  selected?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

export function IconButton({
  label,
  icon,
  selected,
  disabled,
  onClick,
}: IconButtonProps) {
  const setting = useUiMotion();
  return (
    <motion.button
      type="button"
      className={styles.iconButton}
      title={label}
      aria-label={label}
      aria-pressed={selected}
      disabled={disabled}
      onClick={onClick}
      whileTap={setting.reduced || disabled ? undefined : { scale: 0.94 }}
      transition={setting.enter}
    >
      {icon}
    </motion.button>
  );
}
