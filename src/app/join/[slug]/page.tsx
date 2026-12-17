// src/app/join/[slug]/page.tsx -- TypeScript / Screen 2: Applicant Join Page + Leader Approval Board
'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  Lock,
  Send,
  ShieldCheck,
  UserCheck,
  UserPlus,
  XCircle,
} from 'lucide-react';
import { canAcceptApplications, isTeamFull } from '@/lib/pool-logic';
import { useDemoStore } from '@/lib/store';

export default function JoinTeamPage() {
  const params = useParams<{ slug: string }>();
  const slug = typeof params?.slug === 'string' ? params.slug : '';

  const {
    teams,
    registrationOpen,
    account,
    signInQuick,
    signOutQuick,
    applyToTeam,
    decideTeamApplication,
  } = useDemoStore();

  const team = teams.find((t) => t.slug === slug);

  const [viewMode, setViewMode] = useState<'applicant' | 'leader'>('applicant');

  // Quick account fields
  const [accName, setAccName] = useState('Nguyễn Hoàng Nam');
  const [accContact, setAccContact] = useState('discord: nam.dev#8821');
  const [accRole, setAccRole] = useState(team?.missingRoles[0] || 'AI / Backend Dev');

  // Screening answers
  const [answer1, setAnswer1] = useState('');
  const [answer2, setAnswer2] = useState('');
  const [submitState, setSubmitState] = useState<{
    done: boolean;
    error?: string;
  }>({ done: false });

  if (!team) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-[#1e5272] bg-[#0c253a] p-8 text-center">
        <h1 className="text-xl font-bold text-white">Không tìm thấy đội với link này</h1>
        <p className="mt-2 text-sm text-slate-300">
          Link <code className="font-mono text-[#bde6f1]">/join/{slug}</code> chưa tồn tại hoặc đã bị reset demo.
        </p>
        <div className="mt-5 flex justify-center gap-3">
          <Link
            href="/pool"
            className="rounded-lg bg-[#ff5a36] px-4 py-2 text-sm font-bold text-white"
          >
            Về /pool xem danh sách đội
          </Link>
          <Link
            href="/create-card"
            className="rounded-lg border border-[#1e5272] px-4 py-2 text-sm font-semibold text-slate-200"
          >
            Tạo card mới
          </Link>
        </div>
      </div>
    );
  }

  const full = isTeamFull(team);
  const accepting = canAcceptApplications(team, registrationOpen);
  const pendingCount = team.applications.filter((a) => a.status === 'pending').length;

  function handleQuickSignIn(e: React.FormEvent) {
    e.preventDefault();
    if (!accName.trim() || !accContact.trim()) return;
    signInQuick({
      name: accName.trim(),
      contact: accContact.trim(),
      role: accRole.trim() || 'Thành viên',
    });
  }

  function handleApplySubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!account) return;
    if (!answer1.trim() || !answer2.trim()) {
      setSubmitState({ done: false, error: 'Vui lòng trả lời đủ cả 2 câu hỏi lọc của chủ đội.' });
      return;
    }

    const res = applyToTeam(team!.slug, {
      applicantName: account.name,
      applicantContact: account.contact,
      applicantRole: account.role,
      answers: [answer1.trim(), answer2.trim()],
    });

    if (!res.ok) {
      setSubmitState({ done: false, error: res.error });
      return;
    }

    setAnswer1('');
    setAnswer2('');
    setSubmitState({ done: true });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/pool"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#bde6f1] hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Quay lại /pool
        </Link>

        {/* Demo role switcher */}
        <div className="inline-flex rounded-xl border border-[#1e5272] bg-[#0c253a] p-1">
          <button
            type="button"
            onClick={() => setViewMode('applicant')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              viewMode === 'applicant'
                ? 'bg-[#ff5a36] text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <UserPlus className="h-3.5 w-3.5" />
            Vai Ứng viên (từ FB/Discord)
          </button>
          <button
            type="button"
            onClick={() => setViewMode('leader')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              viewMode === 'leader'
                ? 'bg-[#38bdf8] text-[#071928]'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <ClipboardCheck className="h-3.5 w-3.5" />
            Bảng duyệt Chủ đội
            {pendingCount > 0 && (
              <span className="rounded-full bg-[#ff5a36] px-1.5 py-0.2 text-[10px] font-extrabold text-white">
                {pendingCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Team Overview Card — eliminates repetitive Messenger Q&A */}
      <section className="rounded-2xl border border-[#38bdf8]/40 bg-[#0c253a] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#bde6f1] px-3 py-0.5 font-mono text-xs font-bold text-[#071928]">
              {team.competition}
            </span>
            <span
              className={`rounded-full px-3 py-0.5 font-mono text-xs font-bold text-white ${
                team.commitment === 'Tryhard' ? 'bg-[#ff5a36]' : 'bg-sky-600'
              }`}
            >
              {team.commitment}
            </span>
          </div>

          <span
            className={`rounded-lg px-3 py-1 font-mono text-xs font-bold ${
              full
                ? 'border border-slate-500 bg-slate-800 text-slate-300'
                : !registrationOpen
                  ? 'border border-rose-500/40 bg-rose-500/15 text-rose-300'
                  : 'border border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
            }`}
          >
            {full
              ? `FULL (${team.currentMembers}/${team.maxMembers}) · ĐÃ ĐÓNG ĐƠN`
              : !registrationOpen
                ? `ĐÃ ĐÓNG ĐĂNG KÝ (${team.currentMembers}/${team.maxMembers})`
                : `ĐANG TUYỂN (${team.currentMembers}/${team.maxMembers} · CÒN ${team.maxMembers - team.currentMembers} SLOT)`}
          </span>
        </div>

        <h1 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
          {team.name}
        </h1>
        <p className="mt-1 text-sm text-slate-300">
          <strong className="text-[#bde6f1]">Team hiện có:</strong> {team.currentTeamSummary}
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-[#1e5272] bg-[#071928]/70 p-3.5">
            <div className="font-mono text-[11px] font-bold uppercase text-[#ff8a6b]">
              Vị trí đang thiếu
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {team.missingRoles.length > 0 && !full ? (
                team.missingRoles.map((role) => (
                  <span
                    key={role}
                    className="rounded-md bg-[#ff5a36]/20 px-2.5 py-1 text-xs font-bold text-[#ff9b82]"
                  >
                    {role}
                  </span>
                ))
              ) : (
                <span className="text-xs text-slate-400">Đã đủ thành viên</span>
              )}
            </div>
          </div>

          <div className="rounded-xl border border-[#1e5272] bg-[#071928]/70 p-3.5">
            <div className="font-mono text-[11px] font-bold uppercase text-[#7dd3fc]">
              Kỹ năng ưu tiên
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {team.requiredSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md bg-sky-400/15 px-2.5 py-1 text-xs font-medium text-sky-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main workspace: Applicant vs Leader */}
      {viewMode === 'applicant' ? (
        <section className="rounded-2xl border border-[#1e5272] bg-[#0c253a]/90 p-6">
          <h2 className="text-lg font-bold text-white">Ứng tuyển vào đội {team.name}</h2>

          {!accepting ? (
            <div className="mt-4 flex items-start gap-3 rounded-xl border border-slate-600 bg-[#071928] p-4">
              <Lock className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" />
              <div className="text-sm text-slate-300">
                <p className="font-bold text-white">
                  {full
                    ? 'Đội đã chốt đủ người (Full) và tự động đóng nhận đơn.'
                    : 'Cuộc thi đang ở trạng thái Đóng đăng ký — mọi slot trống ảo đã tắt.'}
                </p>
                <Link
                  href="/pool"
                  className="mt-2 inline-block text-xs font-semibold text-[#38bdf8] hover:underline"
                >
                  Xem các đội khác trên /pool →
                </Link>
              </div>
            </div>
          ) : !account ? (
            <form onSubmit={handleQuickSignIn} className="mt-4 space-y-4">
              <div className="rounded-xl border border-[#38bdf8]/30 bg-[#071928]/70 p-3.5 text-xs text-slate-300">
                Bước 1: Tạo tài khoản / đăng nhập nhanh trên hustlyspace để gửi đơn (10 giây, không cần rời trang).
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="block font-mono text-xs text-[#7dd3fc]">Họ tên hiển thị</label>
                  <input
                    type="text"
                    value={accName}
                    onChange={(e) => setAccName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#1e5272] bg-[#071928] px-3 py-2 text-sm text-white outline-none focus:border-[#ff5a36]"
                    required
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-[#7dd3fc]">Discord / Facebook</label>
                  <input
                    type="text"
                    value={accContact}
                    onChange={(e) => setAccContact(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#1e5272] bg-[#071928] px-3 py-2 text-sm text-white outline-none focus:border-[#ff5a36]"
                    required
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-[#7dd3fc]">Vai trò ứng tuyển</label>
                  <input
                    type="text"
                    value={accRole}
                    onChange={(e) => setAccRole(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#1e5272] bg-[#071928] px-3 py-2 text-sm text-white outline-none focus:border-[#ff5a36]"
                    required
                  />
                </div>
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-[#ff5a36] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#e94b28]"
              >
                <UserCheck className="h-4 w-4" />
                Đăng nhập nhanh & mở 2 câu hỏi lọc
              </button>
            </form>
          ) : (
            <form onSubmit={handleApplySubmit} className="mt-4 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-400/30 bg-emerald-950/25 px-4 py-2.5 text-xs">
                <span className="text-emerald-200">
                  Đang ứng tuyển với tài khoản: <strong>{account.name}</strong> ({account.role} · {account.contact})
                </span>
                <button
                  type="button"
                  onClick={signOutQuick}
                  className="font-semibold text-slate-300 hover:text-white hover:underline"
                >
                  Đổi tài khoản
                </button>
              </div>

              <div>
                <label className="block text-sm font-semibold text-white">
                  Câu lọc 1: {team.screeningQuestions[0]}
                </label>
                <textarea
                  rows={2}
                  value={answer1}
                  onChange={(e) => setAnswer1(e.target.value)}
                  placeholder="Nhập câu trả lời ngắn gọn, đúng trọng tâm..."
                  className="mt-1.5 w-full rounded-lg border border-[#1e5272] bg-[#071928] px-3 py-2 text-sm text-white outline-none focus:border-[#ff5a36]"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-white">
                  Câu lọc 2: {team.screeningQuestions[1]}
                </label>
                <textarea
                  rows={2}
                  value={answer2}
                  onChange={(e) => setAnswer2(e.target.value)}
                  placeholder="Nhập câu trả lời ngắn gọn..."
                  className="mt-1.5 w-full rounded-lg border border-[#1e5272] bg-[#071928] px-3 py-2 text-sm text-white outline-none focus:border-[#ff5a36]"
                />
              </div>

              {submitState.error && (
                <p className="rounded-lg border border-rose-500/40 bg-rose-500/15 px-3 py-2 text-xs text-rose-200">
                  {submitState.error}
                </p>
              )}

              {submitState.done && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-400/40 bg-emerald-950/35 p-3.5 text-xs text-emerald-200">
                  <span className="flex items-center gap-1.5 font-semibold">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    Đã gửi đơn thẳng về bảng duyệt của chủ đội!
                  </span>
                  <button
                    type="button"
                    onClick={() => setViewMode('leader')}
                    className="rounded-lg bg-[#38bdf8] px-3 py-1.5 font-bold text-[#071928] hover:bg-[#bde6f1]"
                  >
                    Mở Bảng duyệt Chủ đội ngay →
                  </button>
                </div>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-[#ff5a36] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#e94b28]"
              >
                <Send className="h-4 w-4" />
                Gửi đơn ứng tuyển
              </button>
            </form>
          )}
        </section>
      ) : (
        <section className="space-y-4 rounded-2xl border border-[#38bdf8]/40 bg-[#0c253a]/90 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="flex items-center gap-2 text-lg font-bold text-white">
                <ShieldCheck className="h-5 w-5 text-[#38bdf8]" />
                Bảng duyệt đơn — Chủ đội {team.name}
              </h2>
              <p className="mt-0.5 text-xs text-slate-300">
                Bấm <strong>Chấp nhận</strong> khi đủ sĩ số ({team.maxMembers}/{team.maxMembers}) → đội tự động chốt <code className="font-mono text-[#bde6f1]">Full</code>, đóng toàn bộ đơn chờ và cập nhật ngay sang <code className="font-mono text-[#bde6f1]">/pool</code>.
              </p>
            </div>
            <Link
              href="/pool"
              className="rounded-lg border border-[#1e5272] bg-[#071928] px-3 py-1.5 text-xs font-semibold text-[#bde6f1] hover:border-[#38bdf8]"
            >
              Kiểm tra trên /pool →
            </Link>
          </div>

          {team.applications.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#1e5272] bg-[#071928]/60 p-6 text-center text-sm text-slate-400">
              Chưa có đơn ứng tuyển nào. Hãy chuyển sang tab <strong>Vai Ứng viên</strong> để gửi thử 1 đơn demo!
            </div>
          ) : (
            <div className="space-y-3">
              {team.applications.map((app) => (
                <div
                  key={app.id}
                  className="rounded-xl border border-[#1e5272] bg-[#071928]/85 p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-white">{app.applicantName}</span>
                        <span className="rounded bg-sky-400/15 px-2 py-0.5 text-xs font-semibold text-sky-200">
                          {app.applicantRole}
                        </span>
                        <span className="font-mono text-xs text-slate-400">
                          {app.applicantContact}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {app.status === 'pending' ? (
                        <>
                          <button
                            type="button"
                            disabled={full}
                            onClick={() =>
                              decideTeamApplication(team.slug, app.id, 'accepted')
                            }
                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-bold text-[#071928] transition hover:bg-emerald-400 disabled:opacity-40"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Chấp nhận
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              decideTeamApplication(team.slug, app.id, 'rejected')
                            }
                            className="inline-flex items-center gap-1 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-300 hover:bg-rose-500/20"
                          >
                            <XCircle className="h-3.5 w-3.5" />
                            Từ chối
                          </button>
                        </>
                      ) : (
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase ${
                            app.status === 'accepted'
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : app.status === 'rejected'
                                ? 'bg-rose-500/20 text-rose-300'
                                : 'bg-slate-700 text-slate-300'
                          }`}
                        >
                          {app.status === 'accepted'
                            ? 'Đã chấp nhận'
                            : app.status === 'rejected'
                              ? 'Đã từ chối'
                              : 'Tự đóng (Đội đã Full)'}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-3 space-y-2 border-t border-[#1e5272]/60 pt-3 text-xs">
                    <div>
                      <span className="font-semibold text-[#7dd3fc]">
                        Q1. {team.screeningQuestions[0]}
                      </span>
                      <p className="mt-0.5 text-slate-200">{app.answers[0]}</p>
                    </div>
                    <div>
                      <span className="font-semibold text-[#7dd3fc]">
                        Q2. {team.screeningQuestions[1]}
                      </span>
                      <p className="mt-0.5 text-slate-200">{app.answers[1]}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
