'use client';

import { useState } from 'react';
import {
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
} from '@/components/liquid-glass/glass-button-group';
import {
  GlassPopover,
  GlassPopoverClose,
  GlassPopoverContent,
  GlassPopoverDescription,
  GlassPopoverTitle,
  GlassPopoverTrigger,
} from '@/components/liquid-glass/glass-popover';
import { GlassTabs } from '@/components/liquid-glass/glass-tabs';

const ARCH_OPTIONS = [
  { value: 'arm', label: 'Apple 芯片' },
  { value: 'x86', label: 'Intel 芯片' },
  { value: 'linux', label: 'Linux ARM' },
] as const;

function PrevIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

function NextIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

function PlayIcon({ playing }: { playing: boolean }) {
  return playing ? (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 6v12M15 6v12" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m8 6 10 6-10 6Z" />
    </svg>
  );
}

function AlertIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" />
      <path d="M12 8v4.5M12 16h.01" />
    </svg>
  );
}

export default function LiquidGlassFeaturesDemo() {
  const [arch, setArch] = useState<'arm' | 'x86' | 'linux'>('arm');
  const [frame, setFrame] = useState(1);
  const [playing, setPlaying] = useState(true);

  return (
    <div
      className="dark not-prose relative my-6 overflow-hidden rounded-2xl border border-zinc-800/90 text-white shadow-xl"
      style={{
        background:
          'radial-gradient(80% 70% at 15% 15%, rgba(56, 189, 248, 0.28) 0%, rgba(56, 189, 248, 0) 65%), radial-gradient(80% 70% at 90% 85%, rgba(244, 63, 94, 0.24) 0%, rgba(244, 63, 94, 0) 65%), #090d16',
      }}
    >
      <div className="divide-y divide-white/[0.08]">
        {/* 1. GlassTabs：滑动玻璃透镜 */}
        <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:px-6">
          <div className="space-y-1">
            <div className="text-sm font-semibold text-sky-300">GlassTabs · 滑动透镜</div>
            <p className="text-xs leading-relaxed text-white/60">
              切换选项时，选中透镜沿弹簧轨迹平滑滑过去
            </p>
          </div>
          <div className="shrink-0">
            <GlassTabs
              aria-label="架构选择"
              size="lg"
              options={ARCH_OPTIONS}
              value={arch}
              onValueChange={setArch}
            />
          </div>
        </div>

        {/* 2. GlassButtonGroup：共用一块玻璃的组合工具栏 */}
        <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:px-6">
          <div className="space-y-1">
            <div className="text-sm font-semibold text-sky-300">GlassButtonGroup · 一体工具栏</div>
            <p className="text-xs leading-relaxed text-white/60">
              组内共有一块玻璃机身，悬停播放键会展开文字（第 {frame}/3 帧 · {playing ? '播放中' : '已暂停'}）
            </p>
          </div>
          <div className="flex shrink-0 items-center">
            <GlassButtonGroup
              aria-label="演示帧控制"
              size="lg"
              className="bg-[#232a3b] text-white"
            >
              <GlassButtonGroupItem
                aria-label="上一帧"
                disabled={frame <= 1}
                onClick={() => setFrame((f) => Math.max(1, f - 1))}
              >
                <PrevIcon />
              </GlassButtonGroupItem>
              <GlassButtonGroupItem
                aria-label={playing ? '暂停' : '播放'}
                reveal={playing ? '暂停' : '播放'}
                onClick={() => setPlaying((p) => !p)}
              >
                <PlayIcon playing={playing} />
              </GlassButtonGroupItem>
              <GlassButtonGroupSeparator />
              <GlassButtonGroupItem
                aria-label="下一帧"
                disabled={frame >= 3}
                onClick={() => setFrame((f) => Math.min(3, f + 1))}
              >
                <NextIcon />
              </GlassButtonGroupItem>
            </GlassButtonGroup>
          </div>
        </div>

        {/* 3. GlassPopover：按钮本体变形展开 */}
        <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:px-6">
          <div className="space-y-1">
            <div className="text-sm font-semibold text-rose-300">GlassPopover · 按钮本体变形</div>
            <p className="text-xs leading-relaxed text-white/60">
              点开后按钮直接变形长成悬浮卡片，适合保留当前页可操作的轻提醒
            </p>
          </div>
          <div className="flex shrink-0 items-center">
            <GlassPopover>
              <GlassPopoverTrigger aria-label="注意事项" className="text-rose-300!">
                <AlertIcon />
                注意事项
              </GlassPopoverTrigger>
              <GlassPopoverContent>
                <GlassPopoverTitle>注意事项</GlassPopoverTitle>
                <GlassPopoverDescription>
                  需要保留当前页面可操作时用 Popover，卡片直接从按钮本体长出来。
                </GlassPopoverDescription>
                <GlassPopoverClose variant="solid">知道了</GlassPopoverClose>
              </GlassPopoverContent>
            </GlassPopover>
          </div>
        </div>
      </div>
    </div>
  );
}
