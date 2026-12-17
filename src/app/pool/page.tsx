// src/app/pool/page.tsx -- TypeScript / Screen 3: Pool 2.0 (Teams tab only) / Next.js client
'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Flame,
  Lock,
  Plus,
  Search,
  ToggleLeft,
  ToggleRight,
  Users,
} from 'lucide-react';
import {
  canAcceptApplications,
  computePoolStats,
  filterAndSortTeams,
  getOpenSlots,
  isTeamFull,
} from '@/lib/pool-logic';
import { useDemoStore } from '@/lib/store';
import type { CommitmentLevel, PoolFilter, TeamSizeLimit } from '@/lib/types';

export default function PoolPage() {
  const { teams, registrationOpen, setRegistrationOpen } = useDemoStore();

  const [filter, setFilter] = useState<PoolFilter>({
    teamSize: 'all',
    commitment: 'all',
    status: 'all',
    query: '',
  });

  // Single source of truth for all stats & filter counts
  const stats = useMemo(
    () => computePoolStats(teams, registrationOpen),
    [teams, registrationOpen]
  );

  const visibleTeams = useMemo(
    () => filterAndSortTeams(teams, filter, registrationOpen),
    [teams, filter, registrationOpen]
  );

  return (
    <div className="space-y-6">
      {/* Header + Demo Registration Toggle */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#bde6f1] px-3 py-0.5 font-mono text-xs font-bold text-[#071928]">
              MÀN HÌNH 3 / 3 · /pool
            </span>
            <span className="rounded-full border border-[#38bdf8]/40 bg-[#0c253a] px-3 py-0.5 font-mono text-xs font-semibold text-[#7dd3fc]">
              TAB DUY NHẤT: TEAMS (POOL 2.0)
            </span>
          </div>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            HACK@HUSTLY 2026 — Pool 2.0
          </h1>
          <p className="mt-1 text-sm text-slate-300">
            Sửa đúng 3 lỗi của web gốc: thẻ đội đủ thông tin, bộ lọc chuẩn <strong className="text-white">2–3 người</strong> đồng bộ 1 nguồn số liệu, và tắt sạch slot trống ảo khi đóng đăng ký.
          </p>
        </div>

        {/* Live Demo Toggle for Judges */}
        <div className="flex flex-col items-end gap-2">
          <button
            type="button"
            onClick={() => setRegistrationOpen(!registrationOpen)}
            className={`inline-flex items-center gap-2.5 rounded-xl border px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
              registrationOpen
                ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25'
                : 'border-rose-400/60 bg-rose-500/20 text-rose-200 hover:bg-rose-500/30'
            }`}
          >
            {registrationOpen ? (
              <ToggleRight className="h-5 w-5 text-emerald-400" />
            ) : (
              <ToggleLeft className="h-5 w-5 text-rose-400" />
            )}
            <span>
              Mô phỏng BTC:{' '}
              {registrationOpen ? 'Đang MỞ đăng ký' : 'Đã ĐÓNG đăng ký'}
            </span>
          </button>
          <span className="font-mono text-[11px] text-slate-400">
            Bấm gạt để xem slot ảo tắt sạch &amp; đội Full đẩy xuống cuối
          </span>
        </div>
      </div>

      {/* Closed registration banner */}
      {!registrationOpen && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-400/40 bg-rose-950/35 px-4 py-3 text-sm text-rose-200">
          <div className="flex items-center gap-2">
            <Lock className="h-4 w-4 shrink-0 text-rose-400" />
            <span>
              <strong>Giải đã Đóng đăng ký:</strong> Toàn bộ slot trống ảo đã tự tắt (<strong>0 slot mở</strong>), khóa nút ứng tuyển và giữ các đội <code className="font-mono">Full</code> ở cuối danh sách.
            </span>
          </div>
        </div>
      )}

      {/* Single-source-of-truth stat bar */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-[#1e5272] bg-[#0c253a] p-4">
          <div className="font-mono text-[11px] uppercase text-slate-400">Tổng số đội</div>
          <div className="mt-1 text-2xl font-extrabold text-white">{stats.totalTeams}</div>
          <div className="mt-0.5 font-mono text-[11px] text-slate-400">
            {stats.size2Count} đội 2 người · {stats.size3Count} đội 3 người
          </div>
        </div>

        <div className="rounded-xl border border-[#1e5272] bg-[#0c253a] p-4">
          <div className="font-mono text-[11px] uppercase text-slate-400">Đang tuyển người</div>
          <div className="mt-1 text-2xl font-extrabold text-emerald-400">
            {stats.recruitingTeams}
          </div>
          <div className="mt-0.5 font-mono text-[11px] text-slate-400">
            {registrationOpen ? 'Đang mở nhận đơn' : 'Đã khóa theo giải'}
          </div>
        </div>

        <div className="rounded-xl border border-[#1e5272] bg-[#0c253a] p-4">
          <div className="font-mono text-[11px] uppercase text-slate-400">Slot trống mở</div>
          <div
            className={`mt-1 text-2xl font-extrabold ${
              stats.openSlots > 0 ? 'text-[#ff5a36]' : 'text-slate-400'
            }`}
          >
            {stats.openSlots}
          </div>
          <div className="mt-0.5 font-mono text-[11px] text-slate-400">
            {registrationOpen ? '1 nguồn đồng bộ' : '0 slot ảo'}
          </div>
        </div>

        <div className="rounded-xl border border-[#1e5272] bg-[#0c253a] p-4">
          <div className="font-mono text-[11px] uppercase text-slate-400">Đội đã Full</div>
          <div className="mt-1 text-2xl font-extrabold text-[#bde6f1]">{stats.fullTeams}</div>
          <div className="mt-0.5 font-mono text-[11px] text-slate-400">
            Tự đẩy xuống cuối
          </div>
        </div>
      </section>

      {/* Filter Bar (strictly 2-3 team size, no dead 4/10 option) */}
      <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#1e5272] bg-[#0c253a]/80 p-4">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={filter.query}
            onChange={(e) => setFilter((f) => ({ ...f, query: e.target.value }))}
            placeholder="Tìm theo tên đội, vai trò thiếu, kỹ năng (VD: Gemini, Figma, Frontend)..."
            className="w-full rounded-lg border border-[#1e5272] bg-[#071928] py-2 pl-9 pr-3 text-sm text-white outline-none focus:border-[#ff5a36]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Team size filter: strictly 2-3 per HACK@HUSTLY rules */}
          <div className="inline-flex rounded-lg border border-[#1e5272] bg-[#071928] p-0.5 text-xs">
            {(
              [
                { value: 'all', label: `Mọi size (${stats.totalTeams})` },
                { value: 2, label: `2 người (${stats.size2Count})` },
                { value: 3, label: `3 người (${stats.size3Count})` },
              ] as Array<{ value: 'all' | TeamSizeLimit; label: string }>
            ).map((opt) => (
              <button
                key={String(opt.value)}
                type="button"
                onClick={() => setFilter((f) => ({ ...f, teamSize: opt.value }))}
                className={`rounded-md px-2.5 py-1.5 font-semibold transition ${
                  filter.teamSize === opt.value
                    ? 'bg-[#ff5a36] text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Commitment filter */}
          <select
            value={filter.commitment}
            onChange={(e) =>
              setFilter((f) => ({
                ...f,
                commitment: e.target.value as 'all' | CommitmentLevel,
              }))
            }
            className="rounded-lg border border-[#1e5272] bg-[#071928] px-3 py-2 text-xs font-semibold text-white outline-none focus:border-[#ff5a36]"
          >
            <option value="all">Mọi mức cam kết</option>
            <option value="Tryhard">Tryhard</option>
            <option value="Trải nghiệm">Trải nghiệm</option>
          </select>

          {/* Status filter */}
          <select
            value={filter.status}
            onChange={(e) =>
              setFilter((f) => ({
                ...f,
                status: e.target.value as PoolFilter['status'],
              }))
            }
            className="rounded-lg border border-[#1e5272] bg-[#071928] px-3 py-2 text-xs font-semibold text-white outline-none focus:border-[#ff5a36]"
          >
            <option value="all">Tất cả ({stats.totalTeams})</option>
            <option value="recruiting">Đang tuyển ({stats.recruitingTeams})</option>
            <option value="full">Đã Full ({stats.fullTeams})</option>
          </select>

          <Link
            href="/create-card"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#ff5a36] px-3 py-2 text-xs font-bold text-white hover:bg-[#e94b28]"
          >
            <Plus className="h-3.5 w-3.5" />
            Tạo Team-Up Card
          </Link>
        </div>
      </section>

      {/* Team Cards Grid */}
      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visibleTeams.map((team) => {
          const full = isTeamFull(team);
          const openSlots = getOpenSlots(team, registrationOpen);
          const accepting = canAcceptApplications(team, registrationOpen);
          const pendingApps = team.applications.filter((a) => a.status === 'pending').length;

          return (
            <article
              key={team.id}
              className={`flex flex-col justify-between rounded-2xl border p-5 transition ${
                full
                  ? 'border-slate-800 bg-[#0a1d2e]/60 opacity-70'
                  : !registrationOpen
                    ? 'border-rose-500/25 bg-[#0c253a]/70'
                    : 'border-[#1e5272] bg-[#0c253a] hover:border-[#38bdf8]/70'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold ${
                        team.commitment === 'Tryhard'
                          ? 'bg-[#ff5a36]/20 text-[#ff8a6b]'
                          : 'bg-sky-500/20 text-sky-300'
                      }`}
                    >
                      {team.commitment === 'Tryhard' && <Flame className="h-3 w-3" />}
                      {team.commitment}
                    </span>
                    <span className="rounded-full border border-[#1e5272] bg-[#071928] px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-300">
                      {team.currentMembers}/{team.maxMembers} người
                    </span>
                  </div>

                  {full ? (
                    <span className="rounded-md bg-slate-800 px-2 py-0.5 font-mono text-[11px] font-bold text-slate-300">
                      FULL
                    </span>
                  ) : accepting ? (
                    <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-300">
                      +{openSlots} SLOT
                    </span>
                  ) : (
                    <span className="rounded-md bg-rose-500/15 px-2 py-0.5 font-mono text-[11px] font-bold text-rose-300">
                      ĐÃ KHÓA SLOT
                    </span>
                  )}
                </div>

                <h2 className="mt-3 text-lg font-extrabold text-white">{team.name}</h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  <strong className="text-slate-200">Hiện có:</strong> {team.currentTeamSummary}
                </p>

                {/* Missing roles — never blank on recruiting cards */}
                <div className="mt-3">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#ff8a6b]">
                    {full ? 'Trạng thái đội' : 'Đang tìm vai trò'}
                  </div>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {full ? (
                      <span className="text-xs text-slate-400">
                        Đã chốt đủ {team.maxMembers}/{team.maxMembers} thành viên
                      </span>
                    ) : !registrationOpen ? (
                      <span className="text-xs text-rose-300/90">
                        Slot trống ảo đã tắt do giải đóng đăng ký
                      </span>
                    ) : (
                      team.missingRoles.map((role) => (
                        <span
                          key={role}
                          className="rounded-md border border-[#ff5a36]/40 bg-[#ff5a36]/15 px-2 py-0.5 text-xs font-bold text-[#ff9b82]"
                        >
                          {role}
                        </span>
                      ))
                    )}
                  </div>
                </div>

                {/* Required skills */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {team.requiredSkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded bg-[#071928] px-2 py-0.5 text-[11px] font-medium text-[#bde6f1]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#1e5272]/60 pt-3">
                <span className="flex items-center gap-1 font-mono text-[11px] text-slate-400">
                  <Users className="h-3.5 w-3.5" />
                  {pendingApps > 0 ? `${pendingApps} đơn chờ duyệt` : 'Chưa có đơn chờ'}
                </span>

                <Link
                  href={`/join/${team.slug}`}
                  className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    accepting
                      ? 'bg-[#ff5a36] text-white hover:bg-[#e94b28]'
                      : 'border border-slate-700 bg-[#071928] text-slate-300 hover:border-slate-500'
                  }`}
                >
                  <span>{accepting ? 'Xem & Ứng tuyển' : 'Xem chi tiết'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          );
        })}
      </section>

      {visibleTeams.length === 0 && (
        <div className="rounded-2xl border border-dashed border-[#1e5272] bg-[#0c253a]/50 p-10 text-center text-sm text-slate-400">
          Không có đội nào khớp bộ lọc hiện tại.
        </div>
      )}
    </div>
  );
}
