// 用组件库组装信号工作台。回放只移动内存样本的游标。
// Created on 2026-12-30
// @author: https://github.com/Linmoqian
import React, { useEffect, useState } from "react";
import "../../src/theme.css";
import { createRoot } from "react-dom/client";
import {
  Activity, AudioLines, CodeXml, Copy, Moon, MoveVertical,
  Pause, Play, RotateCcw, Sun,
} from "lucide-react";
import {
  Button, Dialog, IconButton, InfoCapsule, ModeSwitch,
  ProgressMeter, SelectMenu, UiProvider,
} from "../../src";
import { Scope } from "./Scope";
import { LAST_INDEX, SAMPLE_HZ } from "./signal";
import "./workbench.css";

const channels = [
  { value: "A", label: "通道 A · 扫频" },
  { value: "B", label: "通道 B · 方波" },
];
const modes = [
  { value: "raw", label: "原始" },
  { value: "smooth", label: "低通" },
  { value: "both", label: "对比" },
];
const ranges = ["1.5", "3", "6"].map((value) => ({ value, label: `±${value} V` }));

function Guide({ dark, open, close }: { dark: boolean; open: boolean; close: () => void }) {
  const [result, setResult] = useState("");
  useEffect(() => setResult(""), [open]);
  const code = `import { UiProvider, InfoCapsule, ProgressMeter } from "@xiakaolab/ui";
import "@xiakaolab/ui/style.css";

export function Sample() {
  return (
    <UiProvider theme="${dark ? "dark" : "light"}">
      <InfoCapsule tone="accent">示例数据</InfoCapsule>
      <ProgressMeter label="回放进度" value={60} />
    </UiProvider>
  );
}`;
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setResult("已复制");
    } catch {
      setResult("请选中上方代码复制");
    }
  }
  return (
    <Dialog open={open} title="组件与主题" onOpenChange={(visible) => { if (!visible) close(); }}>
      <p>用 UiProvider 切换蓝图主题。工作台通过 SelectMenu 选择通道和量程，ModeSwitch 切换曲线。</p>
      <div className="swatches">
        {["surface", "ink", "accent", "success", "warning", "danger"].map((name) => (
          <code key={name}>
            <i style={{ background: `var(--c-${name})` }} />--c-{name}
          </code>
        ))}
      </div>
      <pre tabIndex={0}>{code}</pre>
      <div className="copy">
        <Button variant="primary" icon={<Copy size={15} />} onClick={copy}>复制示例</Button>
        <span role="status">{result}</span>
      </div>
    </Dialog>
  );
}

function Workbench() {
  const [dark, setDark] = useState(false);
  const [guide, setGuide] = useState(false);
  const [channel, setChannel] = useState("A");
  const [mode, setMode] = useState("both");
  const [range, setRange] = useState("1.5");
  const [index, setIndex] = useState(240);
  const [playing, setPlaying] = useState(false);
  const seek = (value: number) => {
    setPlaying(false);
    setIndex(value);
  };

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setIndex((i) => Math.min(LAST_INDEX, i + 1));
    }, 25);
    const pause = () => setPlaying(false);
    document.addEventListener("visibilitychange", pause);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", pause);
    };
  }, [playing]);
  useEffect(() => {
    if (index === LAST_INDEX) setPlaying(false);
  }, [index]);

  return (
    <UiProvider className="workbench" theme={dark ? "dark" : "light"}>
      <header className="topbar">
        <Activity size={27} color="var(--c-accent)" aria-hidden="true" />
        <strong>XiaKAO UI</strong>
        <h1>信号工作台</h1>
        <IconButton
          label={dark ? "切换浅色" : "切换深色"}
          icon={dark ? <Sun size={19} /> : <Moon size={18} />}
          onClick={() => setDark(!dark)}
        />
        <Button icon={<CodeXml size={17} />} onClick={() => {
          setPlaying(false);
          setGuide(true);
        }}>组件用法</Button>
      </header>
      <main>
        <div className="tools">
          <SelectMenu label="信号通道" icon={<AudioLines size={16} />}
            options={channels} value={channel} onChange={setChannel} />
          <SelectMenu label="电压量程" icon={<MoveVertical size={16} />}
            options={ranges} value={range} onChange={setRange} />
          <ModeSwitch label="显示曲线" options={modes} value={mode} onChange={setMode} />
          <div className="source">
            <InfoCapsule tone="accent">示例数据</InfoCapsule>
            {SAMPLE_HZ / 1000} kHz · {LAST_INDEX + 1} 点
          </div>
        </div>
        <section aria-label="波形回放">
          <Scope channel={channel} mode={mode} range={Number(range)} index={index}
            onSeek={seek} onPause={() => setPlaying(false)} />
          <footer>
            <Button variant="primary"
              icon={playing ? <Pause size={16} /> : <Play size={16} />}
              onClick={() => {
                if (index === LAST_INDEX) setIndex(0);
                setPlaying(!playing);
              }}>
              {playing ? "暂停" : "回放"}
            </Button>
            <IconButton label="回到起点" icon={<RotateCcw size={17} />} onClick={() => seek(0)} />
            <span>0.01×</span>
            <div className="progress">
              <ProgressMeter label="回放进度" value={index * 100 / LAST_INDEX} />
            </div>
            <span className="hint">拖动游标或用方向键逐点查看</span>
          </footer>
        </section>
      </main>
      <Guide dark={dark} open={guide} close={() => setGuide(false)} />
    </UiProvider>
  );
}

createRoot(document.getElementById("root")!).render(<Workbench />);
