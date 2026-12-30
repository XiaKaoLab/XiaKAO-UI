// 受控胶囊模式切换，方向键跳过不可用项，选中状态不依赖颜色。
// Created on 2026-10-18; Updated on 2026-12-30
// @author: https://github.com/Linmoqian
import { useRef, type ReactNode, type KeyboardEvent } from "react";
import styles from "./Pills.module.css";

export interface ModeOption {
  value: string;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
}

export interface ModeSwitchProps {
  label: string;
  value: string;
  options: readonly ModeOption[];
  onChange: (value: string) => void;
}

export function ModeSwitch({
  label,
  value,
  options,
  onChange,
}: ModeSwitchProps) {
  const buttons = useRef(new Map<string, HTMLButtonElement>());
  const enabled = options.filter((option) => !option.disabled);
  const focusValue =
    enabled.find((option) => option.value === value)?.value ??
    enabled[0]?.value;
  const navigate = (
    event: KeyboardEvent<HTMLButtonElement>,
    current: string,
  ) => {
    const index = enabled.findIndex((option) => option.value === current);
    let next: ModeOption | undefined;
    if (event.key === "Home") next = enabled[0];
    else if (event.key === "End") next = enabled[enabled.length - 1];
    else if (["ArrowRight", "ArrowDown"].includes(event.key))
      next = enabled[(index + 1) % enabled.length];
    else if (["ArrowLeft", "ArrowUp"].includes(event.key))
      next = enabled[(index - 1 + enabled.length) % enabled.length];
    if (!next) return;
    event.preventDefault();
    onChange(next.value);
    buttons.current.get(next.value)?.focus();
  };
  return (
    <div className={styles.modes} role="radiogroup" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="radio"
          ref={(node) => {
            if (node) buttons.current.set(option.value, node);
            else buttons.current.delete(option.value);
          }}
          aria-checked={value === option.value}
          disabled={option.disabled}
          tabIndex={focusValue === option.value ? 0 : -1}
          onClick={() => onChange(option.value)}
          onKeyDown={(event) => navigate(event, option.value)}
        >
          {option.icon && (
            <span className={styles.icon} aria-hidden="true">
              {option.icon}
            </span>
          )}
          {option.label}
        </button>
      ))}
    </div>
  );
}
