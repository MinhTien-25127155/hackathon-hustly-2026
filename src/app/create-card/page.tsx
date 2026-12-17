// src/app/create-card/page.tsx -- TypeScript / Screen 1: Create Team-Up Card + PNG export + AI assist
'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  Sparkles,
  Users,
} from 'lucide-react';
import { renderTeamCardToDataUrl } from '@/lib/card-canvas';
import { useDemoStore } from '@/lib/store';
import type { CommitmentLevel, Team, TeamSizeLimit } from '@/lib/types';

export default function CreateCardPage() {
  const { createTeam } = useDemoStore();

  const [competition, setCompetition] = useState('HACK@HUSTLY 2026');
  const [teamName, setTeamName] = useState('Team-Up Builders');
  const [currentTeamSummary, setCurrentTeamSummary] = useState(
    '1 Product/Pitch + 1 Frontend Next.js'
  );
  const [currentMembers, setCurrentMembers] = useState<number>(2);
  const [maxMembers, setMaxMembers] = useState<TeamSizeLimit>(3);
  const [missingRolesText, setMissingRolesText] = useState('AI / Backend Dev');
  const [skillsText, setSkillsText] = useState('TypeScript, Gemini API, Prompting');
  const [commitment, setCommitment] = useState<CommitmentLevel>('Tryhard');
  const [question1, setQuestion1] = useState(
    'Bạn từng tích hợp LLM API hoặc làm backend cho sản phẩm hackathon nào chưa?'
  );
  const [question2, setQuestion2] = useState(
    'Từ tối nay đến hạn nộp 19/12 bạn rảnh khung giờ nào để call & build cùng team?'
  );
  const [socialCaption, setSocialCaption] = useState('');

  const [aiLoading, setAiLoading] = useState(false);
  const [aiMode, setAiMode] = useState<'gemini' | 'fallback' | null>(null);
  const [createdTeam, setCreatedTeam] = useState<Team | null>(null);
  const [pngUrl, setPngUrl] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<'link' | 'caption' | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const missingRoles = useMemo(
    () =>
      missingRolesText
        .split(/[,/·]/)
        .map((item) => item.trim())
        .filter(Boolean),
    [missingRolesText]
  );

  const requiredSkills = useMemo(
    () =>
      skillsText
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
    [skillsText]
  );

  const effectiveCurrent = Math.min(currentMembers, maxMembers - 1);

  const origin =
    typeof window !== 'undefined' ? window.location.origin : 'https://hustlyspace.com';

  const activeJoinUrl = createdTeam
    ? `${origin}/join/${createdTeam.slug}`
    : `${origin}/join/ten-doi-cua-ban`;

  useEffect(() => {
    if (!createdTeam) {
      setPngUrl(null);
      return;
    }
    try {
      const dataUrl = renderTeamCardToDataUrl({
        name: createdTeam.name,
        competition: createdTeam.competition,
        currentTeamSummary: createdTeam.currentTeamSummary,
        currentMembers: createdTeam.currentMembers,
        maxMembers: createdTeam.maxMembers,
        missingRoles: createdTeam.missingRoles,
        requiredSkills: createdTeam.requiredSkills,
        commitment: createdTeam.commitment,
        screeningQuestions: createdTeam.screeningQuestions,
        joinUrl: `${origin}/join/${createdTeam.slug}`,
      });
      setPngUrl(dataUrl);
    } catch {
      setPngUrl(null);
    }
  }, [createdTeam, origin]);

  async function handleAiSuggest() {
    setAiLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/ai/assist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          competition,
          teamName,
          currentTeamSummary,
          missingRoles,
          commitment,
        }),
      });
      if (!res.ok) {
        throw new Error('Không gọi được AI gợi ý.');
      }
      const data = (await res.json()) as {
        screeningQuestions: [string, string];
        requiredSkills: string[];
        socialCaption: string;
        mode: 'gemini' | 'fallback';
      };
      setQuestion1(data.screeningQuestions[0]);
      setQuestion2(data.screeningQuestions[1]);
      if (data.requiredSkills.length > 0) {
        setSkillsText(data.requiredSkills.join(', '));
      }
      setSocialCaption(data.socialCaption);
      setAiMode(data.mode);
    } catch {
      setErrorMsg('Không thể gọi gợi ý AI lúc này, bạn có thể nhập tay trực tiếp.');
    } finally {
      setAiLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    if (!teamName.trim() || !currentTeamSummary.trim() || missingRoles.length === 0) {
      setErrorMsg('Vui lòng nhập đủ tên đội, thông tin team hiện có và vị trí đang thiếu.');
      return;
    }
    if (!question1.trim() || !question2.trim()) {
      setErrorMsg('Vui lòng nhập đủ 2 câu hỏi lọc ứng viên.');
      return;
    }

    const nextTeam = createTeam({
      name: teamName,
      competition,
      currentTeamSummary,
      currentMembers: effectiveCurrent,
      maxMembers,
      missingRoles,
      requiredSkills,
      commitment,
      screeningQuestions: [question1, question2],
      socialCaption:
        socialCaption ||
        `[${competition}] ${teamName} đang tìm ${missingRoles.join(', ')} (${commitment}). Ứng tuyển trực tiếp không cần inbox hỏi lặp:`,
    });

    setCreatedTeam(nextTeam);
  }

  async function handleCopy(text: string, field: 'link' | 'caption') {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      setErrorMsg('Trình duyệt chặn copy tự động, bạn hãy bôi đen và copy thủ công.');
    }
  }

  function handleDownloadPng() {
    if (!pngUrl || !createdTeam) return;
    const link = document.createElement('a');
    link.href = pngUrl;
    link.download = `team-up-${createdTeam.slug}.png`;
    link.click();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#bde6f1] px-3 py-1 font-mono text-xs font-bold text-[#071928]">
            MÀN HÌNH 1 / 3 · /create-card
          </span>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            Tạo Team-Up Card & Link Nhận Đơn
          </h1>
          <p className="mt-1 text-sm text-slate-300">
            Nhập nhanh 5 thông tin → xuất ngay ảnh <code className="font-mono text-[#bde6f1]">.png</code> đăng Facebook/Discord + link <code className="font-mono text-[#bde6f1]">/join/[slug]</code> và tự hiện lên <code className="font-mono text-[#bde6f1]">/pool</code>.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Form column */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-[#1e5272] bg-[#0c253a]/90 p-5 lg:col-span-6"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block font-mono text-xs font-semibold uppercase tracking-wide text-[#7dd3fc]">
                1. Tên giải đấu
              </label>
              <input
                type="text"
                value={competition}
                onChange={(e) => setCompetition(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#1e5272] bg-[#071928] px-3 py-2 text-sm text-white outline-none focus:border-[#ff5a36]"
                placeholder="HACK@HUSTLY 2026"
              />
            </div>

            <div>
              <label className="block font-mono text-xs font-semibold uppercase tracking-wide text-[#7dd3fc]">
                Tên đội của bạn
              </label>
              <input
                type="text"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#1e5272] bg-[#071928] px-3 py-2 text-sm text-white outline-none focus:border-[#ff5a36]"
                placeholder="VD: Rocket Shippers"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="block font-mono text-xs font-semibold uppercase tracking-wide text-[#7dd3fc]">
                2. Team hiện có
              </label>
              <input
                type="text"
                value={currentTeamSummary}
                onChange={(e) => setCurrentTeamSummary(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#1e5272] bg-[#071928] px-3 py-2 text-sm text-white outline-none focus:border-[#ff5a36]"
                placeholder="VD: 1 PM + 1 Frontend React"
              />
            </div>

            <div>
              <label className="block font-mono text-xs font-semibold uppercase tracking-wide text-[#7dd3fc]">
                Sĩ số (chuẩn 2–3)
              </label>
              <div className="mt-1.5 flex gap-1.5">
                <select
                  value={`${effectiveCurrent}/${maxMembers}`}
                  onChange={(e) => {
                    const [cur, max] = e.target.value.split('/').map(Number);
                    setCurrentMembers(cur);
                    setMaxMembers(max === 2 ? 2 : 3);
                  }}
                  className="w-full rounded-lg border border-[#1e5272] bg-[#071928] px-2.5 py-2 text-sm text-white outline-none focus:border-[#ff5a36]"
                >
                  <option value="2/3">2 / 3 (tìm +1)</option>
                  <option value="1/3">1 / 3 (tìm +2)</option>
                  <option value="1/2">1 / 2 (tìm +1)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block font-mono text-xs font-semibold uppercase tracking-wide text-[#7dd3fc]">
                3. Vị trí còn thiếu
              </label>
              <input
                type="text"
                value={missingRolesText}
                onChange={(e) => setMissingRolesText(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#1e5272] bg-[#071928] px-3 py-2 text-sm text-white outline-none focus:border-[#ff5a36]"
                placeholder="VD: AI / Backend, UI/UX"
              />
            </div>

            <div>
              <label className="block font-mono text-xs font-semibold uppercase tracking-wide text-[#7dd3fc]">
                Kỹ năng ưu tiên (cách bằng dấu phẩy)
              </label>
              <input
                type="text"
                value={skillsText}
                onChange={(e) => setSkillsText(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#1e5272] bg-[#071928] px-3 py-2 text-sm text-white outline-none focus:border-[#ff5a36]"
                placeholder="TypeScript, Gemini API, Figma"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-xs font-semibold uppercase tracking-wide text-[#7dd3fc]">
              4. Mức cam kết
            </label>
            <div className="mt-1.5 grid grid-cols-2 gap-2.5">
              {(['Tryhard', 'Trải nghiệm'] as const).map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setCommitment(level)}
                  className={`rounded-lg border px-3 py-2 text-sm font-semibold transition ${
                    commitment === level
                      ? 'border-[#ff5a36] bg-[#ff5a36]/20 text-white'
                      : 'border-[#1e5272] bg-[#071928] text-slate-300 hover:border-[#38bdf8]/60'
                  }`}
                >
                  {level === 'Tryhard' ? 'Tryhard · Chơi tới bến' : 'Trải nghiệm · Học & vui'}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3 rounded-xl border border-[#38bdf8]/30 bg-[#071928]/70 p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="font-mono text-xs font-semibold uppercase tracking-wide text-[#ff8a6b]">
                5. Hai câu hỏi lọc ứng viên
              </label>
              <button
                type="button"
                onClick={handleAiSuggest}
                disabled={aiLoading}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#38bdf8]/50 bg-[#0c253a] px-2.5 py-1 text-xs font-semibold text-[#bde6f1] transition hover:border-[#ff5a36] hover:text-white disabled:opacity-60"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#ff5a36]" />
                {aiLoading ? 'Đang sinh gợi ý...' : 'AI gợi ý 2 câu lọc & caption'}
              </button>
            </div>

            {aiMode && (
              <p className="font-mono text-[11px] text-slate-400">
                Nguồn gợi ý:{' '}
                {aiMode === 'gemini'
                  ? 'Gemini API trực tiếp'
                  : 'Bộ gợi ý cục bộ (thêm GEMINI_API_KEY vào .env.local để chạy Gemini thật)'}
              </p>
            )}

            <input
              type="text"
              value={question1}
              onChange={(e) => setQuestion1(e.target.value)}
              className="w-full rounded-lg border border-[#1e5272] bg-[#0c253a] px-3 py-2 text-sm text-white outline-none focus:border-[#ff5a36]"
              placeholder="Câu hỏi lọc 1..."
            />
            <input
              type="text"
              value={question2}
              onChange={(e) => setQuestion2(e.target.value)}
              className="w-full rounded-lg border border-[#1e5272] bg-[#0c253a] px-3 py-2 text-sm text-white outline-none focus:border-[#ff5a36]"
              placeholder="Câu hỏi lọc 2..."
            />
          </div>

          {errorMsg && (
            <p className="rounded-lg border border-rose-500/40 bg-rose-500/15 px-3 py-2 text-xs text-rose-200">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#ff5a36] px-4 py-3 text-sm font-bold text-white shadow-md shadow-[#ff5a36]/25 transition hover:bg-[#e94b28]"
          >
            <span>Tạo Team-Up Card · Xuất PNG & Đẩy lên /pool</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        {/* Live Preview & Export column */}
        <div className="space-y-4 lg:col-span-6">
          <div className="rounded-2xl border border-[#38bdf8]/40 bg-[#0c253a] p-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#bde6f1]">
                Xem trước Team-Up Card (1200×630 PNG)
              </span>
              <span className="font-mono text-xs text-slate-400">
                Team {effectiveCurrent}/{maxMembers}
              </span>
            </div>

            {/* Visual Preview */}
            <div className="overflow-hidden rounded-xl border border-[#38bdf8]/40 bg-gradient-to-br from-[#071928] to-[#0e2e49] p-5 shadow-lg">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#bde6f1] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#071928]">
                    {(competition || 'HACK@HUSTLY 2026').toUpperCase()}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold text-white ${
                      commitment === 'Tryhard' ? 'bg-[#ff5a36]' : 'bg-sky-500'
                    }`}
                  >
                    {commitment.toUpperCase()}
                  </span>
                </div>
                <span className="rounded-md border border-[#ff5a36]/60 bg-[#ff5a36]/15 px-2 py-0.5 font-mono text-[11px] font-bold text-[#ff8a6b]">
                  TEAM {effectiveCurrent}/{maxMembers} · TÌM +{maxMembers - effectiveCurrent}
                </span>
              </div>

              <h2 className="mt-4 text-2xl font-extrabold text-white">
                {teamName || 'Tên đội của bạn'}
              </h2>
              <p className="mt-1 text-sm font-bold text-[#ff6b47]">
                ĐANG TÌM:{' '}
                {missingRoles.length > 0 ? missingRoles.join(' · ') : 'Đồng đội phù hợp'}
              </p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-sky-300/20 bg-[#071928]/75 p-3">
                  <div className="font-mono text-[10px] font-bold text-sky-300">
                    TEAM HIỆN CÓ
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-200">
                    {currentTeamSummary || 'Chưa nhập thông tin team hiện có'}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {requiredSkills.slice(0, 4).map((skill) => (
                      <span
                        key={skill}
                        className="rounded bg-sky-400/15 px-2 py-0.5 text-[11px] font-medium text-sky-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-lg border border-[#ff5a36]/30 bg-[#071928]/75 p-3">
                  <div className="font-mono text-[10px] font-bold text-[#ff8a6b]">
                    2 CÂU HỎI LỌC NHANH
                  </div>
                  <ol className="mt-1.5 space-y-1.5 text-xs text-slate-200">
                    <li className="line-clamp-2">1. {question1 || '...'}</li>
                    <li className="line-clamp-2">2. {question2 || '...'}</li>
                  </ol>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#ff5a36] px-3 py-2 text-xs font-bold text-white">
                <span>ỨNG TUYỂN TRỰC TIẾP:</span>
                <span className="truncate font-mono text-[#071928]">
                  {activeJoinUrl.replace(/^https?:\/\//, '')}
                </span>
              </div>
            </div>
          </div>

          {/* Output box after creation */}
          {createdTeam && (
            <div className="space-y-3 rounded-2xl border border-emerald-400/40 bg-emerald-950/30 p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-bold text-emerald-300">
                  <Check className="h-4 w-4" />
                  <span>Đã tạo card & tự đẩy đội &ldquo;{createdTeam.name}&rdquo; sang /pool!</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleDownloadPng}
                  disabled={!pngUrl}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-xs font-bold text-[#071928] transition hover:bg-[#bde6f1] disabled:opacity-50"
                >
                  <Download className="h-3.5 w-3.5" />
                  Tải ảnh .PNG đăng FB/Discord
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy(activeJoinUrl, 'link')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#38bdf8]/50 bg-[#0c253a] px-3 py-2 text-xs font-semibold text-white hover:border-[#ff5a36]"
                >
                  {copiedField === 'link' ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copiedField === 'link' ? 'Đã copy link' : 'Copy link ứng tuyển'}
                </button>
              </div>

              {createdTeam.socialCaption && (
                <div className="rounded-lg border border-[#1e5272] bg-[#071928]/90 p-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-bold text-[#7dd3fc]">
                      CAPTION ĐĂNG FACEBOOK / DISCORD
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          `${createdTeam.socialCaption}\n${activeJoinUrl}`,
                          'caption'
                        )
                      }
                      className="text-xs font-semibold text-[#ff8a6b] hover:underline"
                    >
                      {copiedField === 'caption' ? 'Đã copy!' : 'Copy caption + link'}
                    </button>
                  </div>
                  <p className="mt-1.5 whitespace-pre-line text-xs text-slate-200">
                    {createdTeam.socialCaption}
                    {'\n'}
                    {activeJoinUrl}
                  </p>
                </div>
              )}

              <div className="flex flex-wrap gap-2 pt-1">
                <Link
                  href={`/join/${createdTeam.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#ff5a36] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#e94b28]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Mở màn hình 2: /join/{createdTeam.slug}
                </Link>
                <Link
                  href="/pool"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#1e5272] bg-[#0c253a] px-3.5 py-2 text-xs font-semibold text-[#bde6f1] hover:border-[#38bdf8]"
                >
                  <Users className="h-3.5 w-3.5" />
                  Xem đội vừa tạo trên /pool
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
