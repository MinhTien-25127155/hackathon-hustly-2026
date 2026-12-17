// src/components/TopNav.tsx -- TypeScript / 3-screen navigation header / Next.js client
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { RotateCcw, Sparkles, Users, Link2 } from 'lucide-react';
import { useDemoStore } from '@/lib/store';

export function TopNav() {
  const pathname = usePathname();
  const { teams, registrationOpen, resetDemo } = useDemoStore();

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
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <Link
            href="/pool"
            className="flex items-center gap-2 rounded-lg border border-[#38bdf8]/40 bg-[#0c253a] px-3 py-1.5 font-mono text-xs font-bold tracking-wide text-[#bde6f1] transition hover:border-[#ff5a36]"
          >
            <span className="inline-block h-2 w-2 rounded-full bg-[#ff5a36]" />
            HACK@HUSTLY
          </Link>
          <span
            className={`hidden rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold sm:inline-flex ${
              registrationOpen
                ? 'border border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                : 'border border-rose-400/40 bg-rose-500/15 text-rose-300'
            }`}
          >
            {registrationOpen ? 'ĐANG MỞ ĐĂNG KÝ' : 'ĐÃ ĐÓNG ĐĂNG KÝ'}
          </span>
        </div>

        <nav className="flex flex-wrap items-center gap-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.short}
                href={item.href}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  item.active
                    ? 'bg-[#ff5a36] text-white shadow-sm shadow-[#ff5a36]/30'
                    : 'border border-[#1e5272] bg-[#0c253a] text-slate-200 hover:border-[#38bdf8]/60 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={resetDemo}
          title="Đưa dữ liệu mô phỏng về 15 đội ban đầu"
          className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/70 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-slate-500 hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span className="hidden md:inline">Reset demo</span>
        </button>
      </div>
    </header>
  );
}
