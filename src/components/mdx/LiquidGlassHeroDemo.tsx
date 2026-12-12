'use client';

import { useState } from 'react';
import { GlassButton } from '@/components/liquid-glass/glass-button';
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuSeparator,
  GlassDropdownMenuTrigger,
} from '@/components/liquid-glass/glass-dropdown-menu';

interface ThemePreset {
  id: string;
  label: string;
  backdrop: string;
  orbA: string;
  orbB: string;
}

const THEMES: ThemePreset[] = [
  {
    id: 'aurora',
    label: '深蓝极光',
    backdrop:
      'radial-gradient(90% 65% at 85% 0%, rgba(56, 114, 255, 0.55) 0%, rgba(56, 114, 255, 0) 65%), radial-gradient(75% 60% at 15% 100%, rgba(14, 165, 233, 0.34) 0%, rgba(14, 165, 233, 0) 70%), #080c14',
    orbA: 'from-[#2453ff]/45 via-sky-400/20 to-transparent',
    orbB: 'from-cyan-400/30 via-indigo-500/20 to-transparent',
  },
  {
    id: 'sunset',
    label: '暖橙暮光',
    backdrop:
      'radial-gradient(90% 65% at 85% 0%, rgba(249, 115, 22, 0.5) 0%, rgba(249, 115, 22, 0) 65%), radial-gradient(75% 60% at 15% 100%, rgba(236, 72, 153, 0.34) 0%, rgba(236, 72, 153, 0) 70%), #110b14',
    orbA: 'from-orange-500/45 via-rose-400/25 to-transparent',
    orbB: 'from-fuchsia-500/30 via-amber-400/20 to-transparent',
  },
  {
    id: 'emerald',
    label: '翡翠渐变',
    backdrop:
      'radial-gradient(90% 65% at 85% 0%, rgba(16, 185, 129, 0.48) 0%, rgba(16, 185, 129, 0) 65%), radial-gradient(75% 60% at 15% 100%, rgba(59, 130, 246, 0.34) 0%, rgba(59, 130, 246, 0) 70%), #071110',
    orbA: 'from-emerald-400/45 via-teal-400/25 to-transparent',
    orbB: 'from-sky-400/30 via-emerald-500/20 to-transparent',
  },
];

const HELP_ITEMS = [
  { id: 'update', label: '更新订阅配置', desc: '演示选中：刷新远程配置文件' },
  { id: 'fixed', label: '固定常用节点', desc: '演示选中：切换并锁定节点策略' },
  { id: 'tun', label: '终端代理模式', desc: '演示选中：开启命令行接管示例' },
  { id: 'dns', label: '本地 DNS 修复', desc: '演示选中：检查系统 DNS 解析' },
  { id: 'faq', label: '常见问题排查', desc: '演示选中：打开故障排查清单' },
] as const;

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

function SparkIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1" />
    </svg>
  );
}

function ItemIcon({ id }: { id: (typeof HELP_ITEMS)[number]['id'] }) {
  switch (id) {
    case 'update':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20 11a8 8 0 0 0-14.6-4.6L4 8" />
          <path d="M4 4v4h4" />
          <path d="M4 13a8 8 0 0 0 14.6 4.6L20 16" />
          <path d="M20 20v-4h-4" />
        </svg>
      );
    case 'fixed':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 21s6-5.2 6-10.5a6 6 0 1 0-12 0C6 15.8 12 21 12 21Z" />
          <circle cx="12" cy="10.5" r="2.2" />
        </svg>
      );
    case 'tun':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path d="m7.5 10 2.5 2-2.5 2" />
          <path d="M12.5 14h4" />
        </svg>
      );
    case 'dns':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3 5 6v6c0 4.5 3 7.8 7 9 4-1.2 7-4.5 7-9V6l-7-3Z" />
          <path d="m9.5 12 1.8 1.8 3.5-3.8" />
        </svg>
      );
    case 'faq':
      return <HelpIcon />;
  }
}

export default function LiquidGlassHeroDemo() {
  const [themeIndex, setThemeIndex] = useState(0);
  const [status, setStatus] = useState('试着点右上角「使用帮助」展开玻璃菜单，或长按拖动按钮观察回弹');
  const [actionStep, setActionStep] = useState(0);

  const theme = THEMES[themeIndex];
  const cycleTheme = () => {
    const next = (themeIndex + 1) % THEMES.length;
    setThemeIndex(next);
    setStatus(`已切换为「${THEMES[next].label}」光晕，注意观察透明玻璃边缘折射的色彩变化`);
  };

  return (
    <div
      className="dark not-prose relative my-6 overflow-hidden rounded-2xl border border-zinc-800/90 text-white shadow-xl"
      style={{ background: theme.backdrop }}
    >
      {/* 几何色块与网格纹理：给透明玻璃提供可折射的边缘和线条 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-12 right-6 h-48 w-48 rounded-full bg-gradient-to-br blur-2xl ${theme.orbA}`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-16 left-8 h-44 w-44 rounded-full bg-gradient-to-tr blur-2xl ${theme.orbB}`}
      />

      <div className="relative z-10">
        {/* 模拟首页顶栏 */}
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-white/15 bg-white/10 text-xs font-bold tracking-tight">
              LG
            </span>
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold text-white">安装与使用指南</div>
            </div>
          </div>

          <GlassDropdownMenu>
            <GlassDropdownMenuTrigger>
              <HelpIcon />
              使用帮助
            </GlassDropdownMenuTrigger>
            <GlassDropdownMenuContent align="end" className="min-w-52">
              {HELP_ITEMS.slice(0, 4).map((item) => (
                <GlassDropdownMenuItem key={item.id} onSelect={() => setStatus(`${item.label}（${item.desc}）`)}>
                  <ItemIcon id={item.id} />
                  {item.label}
                </GlassDropdownMenuItem>
              ))}
              <GlassDropdownMenuSeparator />
              <GlassDropdownMenuItem onSelect={() => setStatus(`${HELP_ITEMS[4].label}（${HELP_ITEMS[4].desc}）`)}>
                <ItemIcon id={HELP_ITEMS[4].id} />
                {HELP_ITEMS[4].label}
              </GlassDropdownMenuItem>
            </GlassDropdownMenuContent>
          </GlassDropdownMenu>
        </div>

        {/* 舞台主内容区：故意留出垂直空间，让展开后的玻璃菜单直接压在彩色纹理上 */}
        <div className="flex flex-col justify-between gap-6 px-4 py-6 sm:px-6 sm:py-8">
          <div className="max-w-lg space-y-2.5">
            <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
              点一下「使用帮助」，看液态玻璃如何从按钮里长出来
            </h3>
            <p className="text-sm leading-relaxed text-white/70">
              {status}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <GlassButton
              size="lg"
              material="tinted"
              className="bg-[#2453ff] text-white"
              icon={<ArrowIcon />}
              onClick={() => {
                const next = (actionStep + 1) % 3;
                setActionStep(next);
                setStatus(
                  next === 1
                    ? '触发主按钮：按住并拖动按钮可看到物理弹性拉伸，松手后回弹归位'
                    : next === 2
                      ? '「tinted」有色玻璃使用自身底色绘制并带按压高光，适合主操作入口'
                      : '再次点击可体验按钮按压光晕与文字过渡',
                );
              }}
            >
              {actionStep === 1 ? '按住拖一拖试试' : '开始安装'}
            </GlassButton>

            <GlassButton size="lg" tint={0.22} icon={<SparkIcon />} iconPosition="start" onClick={cycleTheme}>
              切换光晕背景（{theme.label}）
            </GlassButton>
          </div>
        </div>
      </div>
    </div>
  );
}
