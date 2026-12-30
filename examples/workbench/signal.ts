// 生成两路确定性演示信号，计算低通对照、峰峰值与有效值。
// Created on 2026-12-30
// @author: https://github.com/Linmoqian
export const SAMPLE_HZ = 4000;
export const LAST_INDEX = 400;
export const timeMs = (index: number) => (index * 1000) / SAMPLE_HZ;

function trace(values: number[]) {
  const power = values.reduce((sum, v) => sum + v * v, 0) / values.length;
  return {
    values,
    peakToPeak: Math.max(...values) - Math.min(...values),
    rms: Math.sqrt(power),
    points: values.map((v, i) => `${i},${-v}`).join(" "),
  };
}

export function makeSignal(channel: string) {
  const raw = Array.from({ length: LAST_INDEX + 1 }, (_, i) => {
    const t = i / SAMPLE_HZ;
    const phase = 2 * Math.PI * t;
    const carrier = channel === "A"
      ? (0.82 - 0.31 * Math.cos(phase * 15)) * Math.sin(phase * (38 + 650 * t))
      : 0.85 * Math.tanh(4 * Math.sin(phase * 45)) + 0.18 * Math.sin(phase * 135);
    return carrier + 0.09 * Math.sin(phase * 710) + 0.055 * Math.sin(phase * 1250);
  });
  // 一阶低通，时间常数 1 ms。首个样本初始化，避免虚构窗口前的历史。
  const weight = 1 - Math.exp(-1 / (0.001 * SAMPLE_HZ));
  let filtered = raw[0];
  const smooth = raw.map((v) => {
    filtered += weight * (v - filtered);
    return filtered;
  });
  return { raw: trace(raw), smooth: trace(smooth) };
}
