// src/components/TopNav.tsx -- TypeScript / 3-screen navigation header / Next.js client
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Database, Link2, RefreshCw, RotateCcw, Sparkles, Users } from 'lucide-react';
import { useDemoStore } from '@/lib/store';

export function TopNav() {
  const pathname = usePathname();
  const {
    teams,
    registrationOpen,
    storageMode,
    syncing,
    refreshPool,
    resetDemo,
  } = useDemoStore();

  const latestSlug = teams[0]?.slug ?? 'rocket-shippers';

  const navItems = [
    {
      href: '/create-card',
      label: '1. Tạo Team-Up Card',
      short: '/create-card',
      icon: Sparkles,
      active: pathname === '/create-card',
    },
    {
      href: `/join/${latestSlug}`,
      label: '2. Link Ứng Tuyển',
      short: '/join/[slug]',
      icon: Link2,
      active: pathname.startsWith('/join/'),
    },
    {
      href: '/pool',
      label: '3. Pool 2.0 (Teams)',
      short: '/pool',
      icon: Users,
      active: pathname === '/pool',
    },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-[#1e5272]/70 bg-[#071928]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2.5 sm:px-6 lg:flex-nowrap">
        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/pool"
            className="flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#38bdf8]/40 bg-[#0c253a] px-2.5 py-1.5 font-mono text-xs font-bold tracking-wide text-[#bde6f1] transition hover:border-[#ff5a36]"
          >
            <span className="inline-block h-2 w-2 rounded-full bg-[#ff5a36]" />
            HACK@HUSTLY
          </Link>
          <span
            className={`hidden whitespace-nowrap rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold sm:inline-flex ${
              registrationOpen
                ? 'border border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                : 'border border-rose-400/40 bg-rose-500/15 text-rose-300'
            }`}
          >
            {registrationOpen ? 'MỞ ĐĂNG KÝ' : 'ĐÓNG ĐĂNG KÝ'}
          </span>
          <span
            title={
              storageMode === 'supabase'
                ? 'Đang đồng bộ thời gian thực qua Supabase Postgres (hỗ trợ 2 thiết bị)'
                : 'Chế độ local demo (thêm SUPABASE env để đồng bộ nhiều thiết bị)'
            }
            className={`hidden items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold lg:inline-flex ${
              storageMode === 'supabase'
                ? 'border border-sky-400/40 bg-sky-500/15 text-sky-200'
                : 'border border-slate-700 bg-slate-900/70 text-slate-400'
            }`}
          >
            <Database className="h-3 w-3" />
            {storageMode === 'supabase' ? 'SUPABASE LIVE' : 'LOCAL DEMO'}
          </span>
        </div>

        <nav className="flex flex-wrap items-center gap-1.5 lg:flex-nowrap">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.short}
                href={item.href}
                className={`flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                  item.active
                    ? 'bg-[#ff5a36] text-white shadow-sm shadow-[#ff5a36]/30'
                    : 'border border-[#1e5272] bg-[#0c253a] text-slate-200 hover:border-[#38bdf8]/60 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => void refreshPool()}
            disabled={syncing}
            title="Đồng bộ dữ liệu mới nhất"
            className="flex items-center gap-1 whitespace-nowrap rounded-lg border border-[#1e5272] bg-[#0c253a] px-2.5 py-1.5 text-xs font-medium text-[#bde6f1] transition hover:border-[#38bdf8] hover:text-white disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${syncing ? 'animate-spin' : ''}`} />
            <span className="hidden xl:inline">Đồng bộ</span>
          </button>

          <button
            type="button"
            onClick={() => void resetDemo()}
            title="Đưa dữ liệu mô phỏng về 15 đội ban đầu"
            className="flex items-center gap-1 whitespace-nowrap rounded-lg border border-slate-700 bg-slate-900/70 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-slate-500 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Reset demo</span>
          </button>
        </div>
      </div>
    </header>
  );
}
