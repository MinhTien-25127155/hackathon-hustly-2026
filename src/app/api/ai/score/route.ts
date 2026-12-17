// src/app/api/ai/score/route.ts -- TypeScript / AI Touchpoint 2: Applicant Fit Brief + Anti-Ghost check
import { NextResponse } from 'next/server';
import { callGeminiJson } from '@/lib/gemini';
import type { AntiGhostRisk, ApplicationAiFit, CommitmentLevel } from '@/lib/types';

interface ScoreRequest {
  team?: {
    name?: string;
    missingRoles?: string[];
    requiredSkills?: string[];
    commitment?: CommitmentLevel;
    screeningQuestions?: [string, string];
  };
  application?: {
    applicantName?: string;
    applicantRole?: string;
    applicantContact?: string;
    answers?: [string, string];
  };
}

function buildFallbackFit(body: ScoreRequest): ApplicationAiFit {
  const missing = (body.team?.missingRoles ?? []).join(' ').toLowerCase();
  const skills = (body.team?.requiredSkills ?? []).map((s) => s.toLowerCase());
  const commitment = body.team?.commitment ?? 'Tryhard';
  const role = (body.application?.applicantRole ?? '').toLowerCase();
  const a1 = (body.application?.answers?.[0] ?? '').trim();
  const a2 = (body.application?.answers?.[1] ?? '').trim();
  const combined = `${role} ${a1} ${a2}`.toLowerCase();

  let score = 58;

  // Role overlap
  const roleTokens = missing
    .split(/[^a-z0-9à-ỹ]+/i)
    .filter((t) => t.length >= 2);
  const roleHit = roleTokens.some((tok) => combined.includes(tok));
  if (roleHit) score += 14;

  // Skill overlap
  const matchedSkills = skills.filter((sk) =>
    sk
      .split(/[\s/]+/)
      .filter((w) => w.length >= 2)
      .some((w) => combined.includes(w))
  );
  score += Math.min(16, matchedSkills.length * 6);

  // Answer specificity & concrete availability
  if (a1.length >= 40) score += 6;
  if (/(https?:\/\/|github|figma|behance|vercel|demo|đồ án|build|ship|rag|api)/i.test(a1)) {
    score += 5;
  }

  const hasClearSchedule = /(\d{1,2}h|\d{1,2}:\d{2}|tối|sáng|chiều|full|cuối tuần|18|19\/12)/i.test(a2);
  const lowCommitmentSignals = /(bận|không chắc|hên xui|ít thời gian|chưa rõ|tùy)/i.test(a2);

  if (hasClearSchedule) score += 5;
  if (commitment === 'Tryhard' && lowCommitmentSignals) score -= 18;
  if (a1.length < 15 || a2.length < 10) score -= 15;

  const fitScore = Math.max(25, Math.min(96, Math.round(score)));

  let antiGhostFlag: AntiGhostRisk = 'low';
  if (lowCommitmentSignals || a2.length < 12) {
    antiGhostFlag = 'high';
  } else if (!hasClearSchedule && commitment === 'Tryhard') {
    antiGhostFlag = 'medium';
  }

  const strength =
    matchedSkills.length > 0
      ? `Khớp trực tiếp kỹ năng đội cần (${matchedSkills.slice(0, 2).join(', ')}) và câu trả lời có dẫn chứng cụ thể.`
      : roleHit
        ? `Đúng vai trò ${body.application?.applicantRole || 'đội đang thiếu'}, trình bày rõ ràng kinh nghiệm liên quan.`
        : `Ứng viên chủ động phản hồi đủ 2 câu lọc và để lại kênh liên hệ trực tiếp.`;

  const riskOrFollowUp =
    antiGhostFlag === 'high'
      ? `Cảnh báo lệch nhịp ${commitment}: câu trả lời về lịch rảnh còn mơ hồ — nên call 5 phút chốt rõ khung giờ ship trước khi nhận.`
      : antiGhostFlag === 'medium'
        ? `Nên hỏi thêm khung giờ online cụ thể tối 18–19/12 để đảm bảo theo kịp nhịp ${commitment} của đội.`
        : `Độ cam kết ổn định — nên hỏi nhanh 1 link sản phẩm/repo gần nhất để chốt phân việc ngay khi nhận vào nhóm.`;

  return {
    fitScore,
    strength,
    riskOrFollowUp,
    antiGhostFlag,
    mode: 'fallback',
  };
}

export async function POST(request: Request) {
  let body: ScoreRequest = {};
  try {
    body = (await request.json()) as ScoreRequest;
  } catch {
    return NextResponse.json({ error: 'Payload không hợp lệ.' }, { status: 400 });
  }

  const fallback = buildFallbackFit(body);

  const prompt = [
    'Bạn là trợ lý AI sàng lọc ứng viên ghép đội (AI Fit Brief) cho chủ đội trên hustlyspace.',
    'Đối chiếu câu trả lời 2 câu lọc + vai trò của ứng viên với nhu cầu thực tế và mức cam kết của đội.',
    'Trả về DUY NHẤT JSON hợp lệ gồm 4 trường:',
    '- fitScore: số nguyên từ 0 đến 100 thể hiện mức độ khớp thực tế.',
    '- strength: đúng 1 câu tiếng Việt ngắn gọn nêu điểm mạnh nổi bật nhất của ứng viên với đội này.',
    '- riskOrFollowUp: đúng 1 câu tiếng Việt ngắn gọn nêu rủi ro lệch nhịp / cảnh báo ghost hoặc 1 câu chủ đội nên hỏi thêm trước khi chốt.',
    '- antiGhostFlag: đúng 1 trong 3 giá trị "low" | "medium" | "high" (rủi ro lệch nhịp/ghost dựa trên độ cụ thể về lịch rảnh và mức cam kết).',
    '',
    `Đội: ${body.team?.name || 'Đội thi'}`,
    `Vị trí đang thiếu: ${(body.team?.missingRoles ?? []).join(', ')}`,
    `Kỹ năng đội cần: ${(body.team?.requiredSkills ?? []).join(', ')}`,
    `Mức cam kết đội: ${body.team?.commitment || 'Tryhard'}`,
    `Câu hỏi lọc 1: ${body.team?.screeningQuestions?.[0] || ''}`,
    `Câu hỏi lọc 2: ${body.team?.screeningQuestions?.[1] || ''}`,
    '--- ỨNG VIÊN ---',
    `Tên: ${body.application?.applicantName || 'Ứng viên'}`,
    `Vai trò đăng ký: ${body.application?.applicantRole || ''}`,
    `Trả lời câu 1: ${body.application?.answers?.[0] || ''}`,
    `Trả lời câu 2: ${body.application?.answers?.[1] || ''}`,
  ].join('\n');

  const parsed = await callGeminiJson<Partial<ApplicationAiFit>>(prompt, 0.35);
  if (
    !parsed ||
    typeof parsed.fitScore !== 'number' ||
    typeof parsed.strength !== 'string' ||
    typeof parsed.riskOrFollowUp !== 'string'
  ) {
    return NextResponse.json(fallback);
  }

  const antiGhostFlag: AntiGhostRisk =
    parsed.antiGhostFlag === 'high' || parsed.antiGhostFlag === 'medium'
      ? parsed.antiGhostFlag
      : 'low';

  const result: ApplicationAiFit = {
    fitScore: Math.max(0, Math.min(100, Math.round(parsed.fitScore))),
    strength: parsed.strength.trim(),
    riskOrFollowUp: parsed.riskOrFollowUp.trim(),
    antiGhostFlag,
    mode: 'gemini',
  };

  return NextResponse.json(result);
}
