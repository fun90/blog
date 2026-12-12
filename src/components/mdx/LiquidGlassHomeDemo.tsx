'use client';

import { useEffect, useRef, useState } from 'react';
import { GlassButton } from '@/components/liquid-glass/glass-button';
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogFooter,
  GlassDialogTitle,
} from '@/components/liquid-glass/glass-dialog';
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuTrigger,
} from '@/components/liquid-glass/glass-dropdown-menu';
import { GlassSelect } from '@/components/liquid-glass/glass-select';
import { GlassTabs } from '@/components/liquid-glass/glass-tabs';

const PLATFORMS = [
  { value: 'ios', label: 'iPhone / iPad' },
  { value: 'android', label: '安卓手机' },
  { value: 'windows', label: 'Windows 电脑' },
  { value: 'macos', label: 'Mac 电脑（当前设备）' },
  { value: 'linux', label: 'Linux 电脑' },
];

const CHIPS = [
  { value: 'arm', label: 'Apple 芯片' },
  { value: 'x86', label: 'Intel 芯片' },
] as const;

const HELP_TOPICS = ['更新订阅', '固定节点', '终端代理', 'DNS 修复', '常见问题'];

function HelpIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" />
      <path d="M9.5 9.4a2.6 2.6 0 0 1 5 .8c0 1.7-2.5 2.1-2.5 3.6" />
      <circle cx="12" cy="17.2" r=".7" fill="currentColor" stroke="none" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function QrIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
      <path d="M14 14h3v3h-3zM17 17h3.5v3.5H17zM14 20.5h3" />
    </svg>
  );
}

export default function LiquidGlassHomeDemo() {
  const [open, setOpen] = useState(false);
  const [settled, setSettled] = useState(false);
  const [platform, setPlatform] = useState('macos');
  const [chip, setChip] = useState<'arm' | 'x86'>('arm');
  const [note, setNote] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (open) setSettled(false);
  }, [open]);

  // 弹窗缩放动画期间每帧触发一次 scroll，让 GlassSelect 跟随重算屏幕坐标
  useEffect(() => {
    if (!open || settled) return;
    let frame = 0;
    const follow = () => {
      formRef.current?.dispatchEvent(new Event('scroll'));
      frame = requestAnimationFrame(follow);
    };
    frame = requestAnimationFrame(follow);
    return () => {
      cancelAnimationFrame(frame);
      formRef.current?.dispatchEvent(new Event('scroll'));
    };
  }, [open, settled]);

  return (
    <div
      className="dark not-prose relative my-6 overflow-hidden rounded-2xl border border-zinc-800/90 text-white shadow-xl"
      style={{
        background:
          'radial-gradient(100% 48% at 50% -10%, rgba(36, 68, 168, 0.45) 0%, rgba(36, 68, 168, 0) 100%), #080c14',
      }}
    >
      {/* 顶栏 */}
      <header className="flex items-center justify-between gap-3 border-b border-white/[0.08] px-5 py-3.5 sm:px-7">
        <div className="flex items-center gap-2.5">
          <span className="grid size-7 place-items-center rounded-lg border border-white/15 bg-white/10 text-[11px] font-bold">
            LG
          </span>
          <span className="text-sm font-semibold text-white">安装与使用指南</span>
        </div>

        <GlassDropdownMenu>
          <GlassDropdownMenuTrigger>
            <HelpIcon />
            使用帮助
          </GlassDropdownMenuTrigger>
          <GlassDropdownMenuContent align="end" className="min-w-44">
            {HELP_TOPICS.map((topic) => (
              <GlassDropdownMenuItem key={topic} onSelect={() => setNote(`已选择帮助主题：${topic}`)}>
                {topic}
              </GlassDropdownMenuItem>
            ))}
          </GlassDropdownMenuContent>
        </GlassDropdownMenu>
      </header>

      {/* 双栏主体：左侧玻璃按钮，右侧普通不透明面板 */}
      <div className="grid grid-cols-1 items-center gap-8 px-5 py-8 sm:px-7 sm:py-10 lg:grid-cols-12">
        <section className="flex flex-col items-start lg:col-span-7">
          <h3 className="text-[28px] leading-[1.2] font-bold tracking-[-0.025em] text-white sm:text-[34px]">
            你好，开发模式
          </h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-white/55">
            专属配置指南示例页，左侧按钮为液态玻璃控件，右侧卡片刻意保持普通不透明面板。
          </p>

          <div className="mt-6 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <GlassButton
              size="lg"
              material="tinted"
              className="w-full bg-[#2453ff] text-white sm:w-auto sm:min-w-44"
              icon={<ArrowIcon />}
              onClick={() => setOpen(true)}
            >
              开始安装
            </GlassButton>
            <GlassButton
              size="lg"
              className="w-full sm:w-auto"
              icon={<QrIcon />}
              iconPosition="start"
              onClick={() => setNote('订阅链接入口：向导之外为熟手准备的快捷通道')}
            >
              订阅链接
            </GlassButton>
          </div>

          {note && (
            <p className="mt-3 text-xs text-sky-300/90">
              {note}
            </p>
          )}
        </section>

        {/* 普通不透明卡片（不用 GlassCard） */}
        <section
          aria-label="我的账号"
          className="rounded-[22px] bg-[#121723] p-5 ring-1 ring-white/[0.09] lg:col-span-5"
        >
          <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] pb-3.5">
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-xl bg-white text-[13px] font-bold text-[#0b1222]">
                开
              </span>
              <div>
                <p className="text-sm leading-tight font-semibold text-white">开发模式</p>
                <p className="mt-1 text-[11px] leading-none text-white/45">订阅账号</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0d9455]/20 px-2.5 py-1 text-[11.5px] font-medium text-[#7fe0b0]">
              <span className="size-1.5 rounded-full bg-[#0d9455]" />
              状态正常
            </span>
          </div>

          <div className="mt-3.5 flex flex-col gap-2.5">
            <div className="rounded-2xl bg-white/[0.03] p-3.5 ring-1 ring-white/[0.06]">
              <div className="flex items-center justify-between text-[11.5px]">
                <span className="text-white/50">本期流量</span>
                <span className="text-white/50 tabular-nums">已用 32%</span>
              </div>
              <div className="mt-1.5 flex items-baseline gap-1.5 tabular-nums">
                <span className="text-xl font-bold text-white">331 GB</span>
                <span className="text-xs text-white/45">/ 1 TB</span>
              </div>
              <span className="mt-2.5 block h-2 overflow-hidden rounded-full bg-white/[0.1]">
                <span className="block h-full w-[32%] rounded-full bg-[#2453ff]" />
              </span>
              <p className="mt-2 text-[11.5px] text-white/45 tabular-nums">12 月 21 日 重置</p>
            </div>

            <div className="flex items-center justify-between rounded-2xl bg-white/[0.03] px-3.5 py-3 ring-1 ring-white/[0.06]">
              <div>
                <span className="block text-[11.5px] text-white/50">有效期至</span>
                <span className="mt-1 block text-[17px] font-bold text-white tabular-nums">1 月 2 日</span>
              </div>
              <span className="rounded-lg bg-white/[0.07] px-2.5 py-1 text-[11.5px] font-medium text-white/60 tabular-nums">
                剩 21 天
              </span>
            </div>
          </div>
        </section>
      </div>

      {/* 点击「开始安装」弹出的真实 GlassDialog + GlassSelect + GlassTabs */}
      <GlassDialog
        open={open}
        onOpenChange={(next, { returnValue }) => {
          setOpen(next);
          if (!next && returnValue === 'start') {
            const pLabel = PLATFORMS.find((p) => p.value === platform)?.label ?? platform;
            const cLabel = platform === 'macos' ? ` · ${CHIPS.find((c) => c.value === chip)?.label}` : '';
            setNote(`已提交向导配置：${pLabel}${cLabel}`);
          }
        }}
        onOpenChangeComplete={setSettled}
      >
        <GlassDialogContent>
          <GlassDialogTitle>开始安装</GlassDialogTitle>
          <form ref={formRef} method="dialog" className="flex flex-col gap-4">
            <GlassSelect
              label="安装到哪台设备"
              className="w-full"
              value={platform}
              onValueChange={(v) => v && setPlatform(v)}
              options={PLATFORMS}
            />

            {platform === 'macos' && (
              <fieldset className="flex flex-col">
                <legend className="mb-2 flex items-center gap-2 text-sm font-semibold">
                  Mac 是哪种芯片？
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#0d9455]/20 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                    已自动识别
                  </span>
                </legend>
                <GlassTabs
                  aria-label="Mac 是哪种芯片？"
                  size="lg"
                  className="w-full"
                  options={CHIPS}
                  value={chip}
                  onValueChange={setChip}
                />
              </fieldset>
            )}

            <GlassDialogFooter>
              <GlassDialogClose>取消</GlassDialogClose>
              <GlassDialogClose type="submit" value="start" variant="solid">
                开始安装
              </GlassDialogClose>
            </GlassDialogFooter>
          </form>
        </GlassDialogContent>
      </GlassDialog>
    </div>
  );
}
