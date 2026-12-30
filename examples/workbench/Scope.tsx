// 蓝图波形、逐点游标和整窗统计共用相同的采样序列。
// Created on 2026-12-30
// @author: https://github.com/Linmoqian
import React, { useMemo } from "react";
import { Crosshair } from "lucide-react";
import { LAST_INDEX, makeSignal, timeMs } from "./signal";

interface ScopeProps {
  channel: string;
  range: number;
  mode: string;
  index: number;
  onSeek: (index: number) => void;
  onPause: () => void;
}

function Reading({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>{value.toFixed(3)} <small>V</small></dd>
    </div>
  );
}

const ticks = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

export function Scope({ channel, range, mode, index, onSeek, onPause }: ScopeProps) {
  const { raw, smooth } = useMemo(() => makeSignal(channel), [channel]);
  const primary = mode === "raw" ? raw : smooth;
  const voltage = primary.values[index];
  const percent = (index * 100) / LAST_INDEX;
  const elapsed = timeMs(index).toFixed(2);
  return (
    <div className="scope">
      <figure>
        <figcaption>
          <span>电压 (V)</span>
          {mode !== "smooth" && <span className="raw key">原始</span>}
          {mode !== "raw" && <span className="smooth key">低通</span>}
        </figcaption>
        <div className="plot">
          {[-3, -2, -1, 0, 1, 2, 3].map((tick) => (
            <span key={tick} className="y-label" style={{ top: `${50 - tick * 100 / 6}%` }}>
              {(tick * range / 3).toFixed(1)}
            </span>
          ))}
          {ticks.map((tick) => (
            <span key={tick} className="x-label" style={{ left: `${tick}%` }}>
              {timeMs(tick * LAST_INDEX / 100)}
            </span>
          ))}
          <svg
            viewBox={`0 ${-range} ${LAST_INDEX} ${2 * range}`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {mode !== "smooth" && <polyline className="raw" points={raw.points} />}
            {mode !== "raw" && <polyline className="smooth" points={smooth.points} />}
          </svg>
          <div className="cursor" style={{ left: `${percent}%` }}>
            <i className={mode === "raw" ? "raw" : "smooth"}
               style={{ top: `${50 - voltage * 50 / range}%` }} />
          </div>
          <span className="time-tag" style={{ left: `clamp(40px, ${percent}%, 100% - 40px)` }}>
            {elapsed} ms
          </span>
          <input
            type="range"
            min={0}
            max={LAST_INDEX}
            value={index}
            aria-label="波形游标"
            aria-valuetext={`${elapsed} 毫秒，${voltage.toFixed(3)} 伏`}
            onPointerDown={onPause}
            onChange={(event) => onSeek(event.currentTarget.valueAsNumber)}
          />
        </div>
        <div className="time-axis">时间 (ms)</div>
      </figure>
      <aside aria-label="电压读数">
        <h2><Crosshair size={16} aria-hidden="true" />游标读数</h2>
        <dl className="samples" data-mode={mode}>
          {mode !== "smooth" && <Reading label="原始" value={raw.values[index]} />}
          {mode !== "raw" && <Reading label="低通" value={smooth.values[index]} />}
        </dl>
        <h2>{mode === "raw" ? "原始" : "低通"} · 整窗统计</h2>
        <dl>
          <Reading label="峰峰值" value={primary.peakToPeak} />
          <Reading label="有效值" value={primary.rms} />
        </dl>
      </aside>
    </div>
  );
}
