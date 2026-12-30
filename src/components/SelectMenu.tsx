// 附着于触发入口的文字选择菜单，统一焦点、键盘选择和外侧收起。
// Created on 2026-10-21; Updated on 2026-12-30
// @author: https://github.com/Linmoqian
import { ChevronDown } from "lucide-react";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { motion } from "motion/react";
import { UI_MOTION, useUiMotion } from "../animation/index.js";
import styles from "./SelectMenu.module.css";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}
export interface SelectMenuProps {
  label: string;
  value: string;
  options: readonly SelectOption[];
  onChange: (value: string) => void;
  placeholder?: string;
  icon?: ReactNode;
  disabled?: boolean;
  busy?: boolean;
  title?: string;
  triggerLabel?: string;
  className?: string;
}

function useSelectMenuState(locked: boolean) {
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const [open, setOpen] = useState(false);
  const [previousLock, setPreviousLock] = useState(locked);
  // 锁定发生时清除旧展开意图，解锁不能恢复已经失效的菜单。
  if (previousLock !== locked) {
    setPreviousLock(locked);
    if (locked) setOpen(false);
  }
  const expanded = open && !locked;

  useEffect(() => {
    if (!expanded) return;
    const selected = menu.current?.querySelector<HTMLButtonElement>(
      '[aria-checked="true"]:not(:disabled)',
    );
    (
      selected ??
      menu.current?.querySelector<HTMLButtonElement>("button:not(:disabled)")
    )?.focus();
    const closeOutside = (event: MouseEvent) => {
      if (event.target instanceof Node && !root.current?.contains(event.target))
        setOpen(false);
    };
    document.addEventListener("click", closeOutside);
    return () => document.removeEventListener("click", closeOutside);
  }, [expanded]);

  function close() {
    setOpen(false);
    trigger.current?.focus();
  }
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape" && expanded) {
      event.preventDefault();
      event.stopPropagation();
      close();
    } else if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
      event.preventDefault();
      if (!expanded) {
        if (!locked) setOpen(true);
        return;
      }
      const items = [
        ...(menu.current?.querySelectorAll<HTMLButtonElement>(
          "button:not(:disabled)",
        ) ?? []),
      ];
      const current = items.indexOf(
        document.activeElement as HTMLButtonElement,
      );
      const next =
        event.key === "Home"
          ? 0
          : event.key === "End"
            ? items.length - 1
            : (current + (event.key === "ArrowDown" ? 1 : -1) + items.length) %
              items.length;
      items[next]?.focus();
    }
  }
  return { root, trigger, menu, menuId, expanded, setOpen, close, onKeyDown };
}

export function SelectMenu({
  label,
  value,
  options,
  onChange,
  placeholder = "请选择",
  icon,
  disabled = false,
  busy = false,
  title,
  triggerLabel,
  className = "",
}: SelectMenuProps) {
  const locked =
    disabled || busy || !options.some((option) => !option.disabled);
  const { root, trigger, menu, menuId, expanded, setOpen, close, onKeyDown } =
    useSelectMenuState(locked);
  const { reduced } = useUiMotion();
  const selectedLabel =
    options.find((option) => option.value === value)?.label ?? placeholder;
  return (
    <div
      ref={root}
      className={`${styles.root} ${className}`}
      data-open={expanded}
      onKeyDown={onKeyDown}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={trigger}
        type="button"
        className={styles.trigger}
        title={title ?? selectedLabel}
        aria-label={triggerLabel ?? label}
        aria-describedby={`${menuId}-value`}
        aria-haspopup="menu"
        aria-expanded={expanded}
        aria-controls={expanded ? menuId : undefined}
        aria-busy={busy}
        disabled={locked}
        onClick={() => setOpen((current) => !current)}
      >
        {icon}
        <span id={`${menuId}-value`} className={styles.name}>{selectedLabel}</span>
        <ChevronDown size={13} aria-hidden="true" />
      </button>
      {expanded && (
        <motion.div
          ref={menu}
          id={menuId}
          role="menu"
          aria-label={label}
          className={styles.menu}
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={reduced ? UI_MOTION.instant : UI_MOTION.popover}
        >
          {options.map((option) => (
            <button
              type="button"
              key={option.value}
              role="menuitemradio"
              aria-checked={option.value === value}
              disabled={option.disabled}
              title={option.label}
              onClick={() => {
                close();
                if (!locked && !option.disabled && option.value !== value)
                  onChange(option.value);
              }}
            >
              {option.label}
            </button>
          ))}
        </motion.div>
      )}
    </div>
  );
}
