// 主题和减少动画设置仅影响该组件树，嵌套时沿用父级设置。
// Created on 2026-10-18; Updated on 2026-12-30
// @author: https://github.com/Linmoqian
import { createContext, useContext, type ReactNode } from "react";
import { MotionConfig, useReducedMotion } from "motion/react";
import styles from "./tokens.module.css";

export type UiTheme = "light" | "dark" | "inherit";
export interface UiProviderProps {
  children: ReactNode;
  theme?: UiTheme;
  reduceMotion?: boolean;
  className?: string;
}
export interface UiSettings {
  reducedMotion: boolean;
}

const Settings = createContext<UiSettings | null>(null);
export const useUiSettings = (): UiSettings =>
  useContext(Settings) ?? { reducedMotion: false };

export function UiProvider({
  children,
  theme,
  reduceMotion = false,
  className,
}: UiProviderProps) {
  const parent = useContext(Settings);
  const systemReduced = useReducedMotion();
  const reducedMotion = Boolean(systemReduced || reduceMotion || parent?.reducedMotion);
  const mode = theme ?? (parent ? "inherit" : "light");
  const explicit = mode !== "inherit";
  return (
    <Settings.Provider value={{ reducedMotion }}>
      <MotionConfig reducedMotion={reducedMotion ? "always" : "user"}>
        <div
          className={[styles.root, explicit && "xk-theme", className].filter(Boolean).join(" ")}
          data-theme={explicit ? mode : undefined}
          data-x-theme={mode}
          data-x-motion={reducedMotion ? "reduced" : "full"}
        >
          {children}
        </div>
      </MotionConfig>
    </Settings.Provider>
  );
}
