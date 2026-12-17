// src/app/api/ai/assist/route.ts -- TypeScript / AI Touchpoint 1: Parse raw messy post -> structured Team-Up Card + questions + caption
import { NextResponse } from 'next/server';
import { callGeminiJson } from '@/lib/gemini';
import type { CommitmentLevel, TeamSizeLimit } from '@/lib/types';

interface AssistRequest {
  rawPost?: string;
  competition?: string;
  teamName?: string;
  currentTeamSummary?: string;
  currentMembers?: number;
  maxMembers?: TeamSizeLimit;
  missingRoles?: string[];
  commitment?: CommitmentLevel;
}

interface AssistResponse {
  teamName?: string;
  competition?: string;
  currentTeamSummary?: string;
  currentMembers?: number;
  maxMembers?: TeamSizeLimit;
  missingRoles?: string[];
  commitment?: CommitmentLevel;
  screeningQuestions: [string, string];
  requiredSkills: string[];
  socialCaption: string;
  mode: 'gemini' | 'fallback';
}

function inferFromRawPost(raw: string): Partial<AssistRequest> & { inferredSkills: string[] } {
  const lower = raw.toLowerCase();

  // Detect commitment
  const commitment: CommitmentLevel =
    /(vui|trải nghiệm|hoc hoi|học hỏi|nhẹ nhàng|chill)/i.test(raw) &&
    !/(tryhard|giải nhất|đánh giải|ăn giải|tới bến)/i.test(raw)
      ? 'Trải nghiệm'
      : 'Tryhard';

  // Detect currentMembers & maxMembers (strictly 2-3 per HACK@HUSTLY)
  let currentMembers = 2;
  let maxMembers: TeamSizeLimit = 3;
  if (/(1 mình|một mình|solo|mình đang tìm 1 bạn|đội 2 người|team 2 người)/i.test(raw)) {
    currentMembers = 1;
    maxMembers = /(tìm 2|\+2|2 bạn|3 người)/i.test(raw) ? 3 : 2;
  } else if (/(2 đứa|2 bạn|2 thành viên|2 người|2\/3|cần \+1|tìm \+1|thiếu 1)/i.test(raw)) {
    currentMembers = 2;
    maxMembers = 3;
  }

  // Detect competition
  let competition = 'HACK@HUSTLY 2026';
  if (/mit\s*50k/i.test(raw)) competition = 'MIT $50K Vietnam';
  else if (/diamond challenge/i.test(raw)) competition = 'Diamond Challenge 2026';
  else if (/young lions/i.test(raw)) competition = 'Vietnam Young Lions';

  // Detect missing roles & skills from the "cần / tìm / thiếu" clause if present
  const needMatch = raw.match(/(?:cần|tìm|thiếu|tuyển)[^.!?\n]*/i);
  const needClause = (needMatch ? needMatch[0] : raw).toLowerCase();
  const haveClause = needMatch ? raw.slice(0, needMatch.index ?? 0).toLowerCase() : '';

  const missingRoles: string[] = [];
  const inferredSkills: string[] = [];

  if (/(design|figma|ui|ux|slide|canva)/i.test(needClause)) {
    missingRoles.push('UI/UX & Slide Designer');
    inferredSkills.push('Figma', 'UI/UX', 'Slide Pitch');
  }
  if (/(front|fe\b|react|next|web)/i.test(needClause)) {
    missingRoles.push('Frontend Builder');
    inferredSkills.push('React / Next.js', 'Tailwind CSS', 'Vercel');
  }
  if (/(ai\b|llm|gemini|back|be\b|fullstack|code|dev)/i.test(needClause)) {
    missingRoles.push('AI / Backend Dev');
    inferredSkills.push('TypeScript / Python', 'Gemini API', 'Supabase');
  }
  if (/(pitch|biz|business|product|pm\b|memo|marketing|thuyết trình|nghiên cứu)/i.test(needClause)) {
    missingRoles.push('Product & Pitch');
    inferredSkills.push('Product Insight', 'Founder Memo', 'Pitching');
  }

  if (missingRoles.length === 0) {
    missingRoles.push('Frontend / Product Builder');
    inferredSkills.push('Next.js', 'Product Thinking', 'Pitching');
  }

  // Build currentTeamSummary from haveClause
  const haveParts: string[] = [];
  if (/(dev|code|backend|be\b|frontend|fe\b|fullstack|it\b|bk|bách khoa|khtn|cntt)/i.test(haveClause)) {
    haveParts.push('Dev / Tech');
  }
  if (/(ai\b|data|ml\b)/i.test(haveClause)) haveParts.push('AI / Data');
  if (/(biz|kinh tế|ftu|neu|ueh|pm\b|product|marketing|pitch)/i.test(haveClause)) {
    haveParts.push('Product / Business');
  }
  if (/(design|ui|ux|figma)/i.test(haveClause)) haveParts.push('UI/UX Design');

  const currentTeamSummary =
    haveParts.length > 0
      ? `${currentMembers} thành viên (${haveParts.join(' + ')})`
      : `${currentMembers} thành viên đang sẵn sàng build sản phẩm`;

  // Extract explicit team name if mentioned (e.g. "team ABC", "đội XYZ")
  const nameMatch = raw.match(/(?:team|đội)\s+([A-ZÀ-Ỵ0-9][A-Za-zÀ-ỹ0-9_-]{1,24}(?:\s+[A-ZÀ-Ỵ0-9][A-Za-zÀ-ỹ0-9_-]{1,18})?)/);
  const teamName =
    nameMatch && !/^(mình|tôi|em|tụi|chúng|cần|tìm|đang|có|2|3|1)$/i.test(nameMatch[1].trim())
      ? nameMatch[1].trim()
      : lower.includes('bk') || lower.includes('bách khoa')
        ? 'BK Sprint Squad'
        : 'Hustly Builders';

  return {
    teamName,
    competition,
    currentTeamSummary,
    currentMembers,
    maxMembers,
    missingRoles: missingRoles.slice(0, 2),
    commitment,
    inferredSkills: Array.from(new Set(inferredSkills)).slice(0, 4),
  };
}

function buildFallbackSuggestion(body: AssistRequest): AssistResponse {
  const parsed = body.rawPost?.trim() ? inferFromRawPost(body.rawPost.trim()) : null;

  const competition = body.competition?.trim() || parsed?.competition || 'HACK@HUSTLY 2026';
  const teamName = body.teamName?.trim() || parsed?.teamName || 'Team-Up Builders';
  const currentTeamSummary =
    body.currentTeamSummary?.trim() ||
    parsed?.currentTeamSummary ||
    '2 thành viên đang sẵn sàng build sản phẩm';
  const currentMembers = body.currentMembers ?? parsed?.currentMembers ?? 2;
  const maxMembers: TeamSizeLimit =
    (body.maxMembers ?? parsed?.maxMembers) === 2 ? 2 : 3;
  const roles =
    body.missingRoles && body.missingRoles.length > 0
      ? body.missingRoles
      : parsed?.missingRoles && parsed.missingRoles.length > 0
        ? parsed.missingRoles
        : ['Frontend / AI Builder'];
  const roleLabel = roles.join(', ');
  const commitment: CommitmentLevel =
    body.commitment ?? parsed?.commitment ?? 'Tryhard';

  const roleLower = roleLabel.toLowerCase();
  const skills: string[] = [...(parsed?.inferredSkills ?? [])];
  if (roleLower.includes('front') || roleLower.includes('web') || roleLower.includes('react')) {
    skills.push('React / Next.js', 'Tailwind CSS', 'Deploy Vercel');
  }
  if (roleLower.includes('ai') || roleLower.includes('back') || roleLower.includes('data')) {
    skills.push('Gemini API', 'TypeScript / Python', 'Supabase');
  }
  if (roleLower.includes('ui') || roleLower.includes('ux') || roleLower.includes('design') || roleLower.includes('slide')) {
    skills.push('Figma', 'UI/UX Flow', 'Slide Pitch');
  }
  if (roleLower.includes('pitch') || roleLower.includes('product') || roleLower.includes('biz')) {
    skills.push('Product Insight', 'Founder Memo', 'Demo Storytelling');
  }
  const uniqueSkills = Array.from(new Set(skills));
  if (uniqueSkills.length === 0) {
    uniqueSkills.push('Chủ động', 'Làm việc nhóm nhanh', 'Đúng deadline');
  }

  const q1 = `Với vị trí ${roleLabel}, bạn từng tự tay làm phần nào tương tự chưa? Cho team xin 1-2 dòng mô tả hoặc link sản phẩm nhanh.`;
  const q2 =
    commitment === 'Tryhard'
      ? 'Team chạy chế độ Tryhard đến hạn nộp 19/12 — bạn có thể ngồi call & ship cùng nhóm khung giờ nào từ hôm nay?'
      : 'Team ưu tiên học hỏi và làm gọn gàng đúng hạn — bạn muốn phụ trách phần nào và rảnh khung giờ nào?';

  const openSlots = Math.max(1, maxMembers - currentMembers);
  const socialCaption = [
    `[${competition}] ${teamName} đang tìm +${openSlots} mảnh ghép ${roleLabel} (${commitment})!`,
    `Team hiện có: ${currentTeamSummary}.`,
    `Kỹ năng ưu tiên: ${uniqueSkills.slice(0, 4).join(', ')}.`,
    'Quét QR trên ảnh hoặc bấm link bên dưới để xem đủ thông tin & ứng tuyển nhanh trong 30 giây (không cần inbox hỏi lặp):',
  ].join('\n');

  return {
    teamName,
    competition,
    currentTeamSummary,
    currentMembers,
    maxMembers,
    missingRoles: roles.slice(0, 2),
    commitment,
    screeningQuestions: [q1, q2],
    requiredSkills: uniqueSkills.slice(0, 4),
    socialCaption,
    mode: 'fallback',
  };
}

export async function POST(request: Request) {
  let body: AssistRequest = {};
  try {
    body = (await request.json()) as AssistRequest;
  } catch {
    return NextResponse.json(
      { error: 'Payload JSON không hợp lệ.' },
      { status: 400 }
    );
  }

  const fallback = buildFallbackSuggestion(body);
  const hasRawPost = Boolean(body.rawPost?.trim());

  const prompt = hasRawPost
    ? [
        'Bạn là lõi AI bóc tách tin tuyển đồng đội cho nền tảng hustlyspace (cuộc thi HACK@HUSTLY quy định đội 2-3 người).',
        'Từ đoạn tin rao thô lộn xộn của sinh viên bên dưới, hãy bóc tách sạch và trả về DUY NHẤT JSON hợp lệ gồm các trường:',
        '- teamName: chuỗi ngắn gọn tên đội (nếu tin không nêu tên đội, đặt 1 tên gọn phù hợp bối cảnh, tối đa 3 từ).',
        '- competition: tên cuộc thi (mặc định "HACK@HUSTLY 2026" nếu không nói rõ giải khác).',
        '- currentTeamSummary: tóm tắt ngắn những thành viên hiện có của đội (tiếng Việt).',
        '- currentMembers: số nguyên 1 hoặc 2 (số thành viên hiện có, luôn nhỏ hơn maxMembers).',
        '- maxMembers: số nguyên 2 hoặc 3 (sĩ số tối đa theo thể lệ 2-3 người).',
        '- missingRoles: mảng 1-2 vai trò đang cần tuyển rõ ràng.',
        '- requiredSkills: mảng 3-4 tag kỹ năng chuẩn hóa ngắn gọn để hiển thị trên /pool.',
        '- commitment: đúng 1 trong 2 giá trị "Tryhard" hoặc "Trải nghiệm".',
        '- screeningQuestions: mảng đúng 2 câu hỏi lọc thực chiến ngắn gọn bằng tiếng Việt (câu 1 kiểm tra năng lực thực tế đúng vai trò, câu 2 kiểm tra lịch rảnh/độ cam kết chống ghost).',
        '- socialCaption: đoạn caption tiếng Việt 3-4 dòng tự nhiên để đăng Facebook/Discord kèm ảnh Team-Up Card có mã QR.',
        '',
        `Đoạn tin rao thô: """${body.rawPost!.trim()}"""`,
      ].join('\n')
    : [
        'Bạn là trợ lý ghép đội cho nền tảng thi đấu sinh viên hustlyspace.',
        'Trả về DUY NHẤT JSON hợp lệ gồm 3 trường:',
        '- screeningQuestions: mảng đúng 2 câu hỏi lọc ngắn gọn, thực chiến bằng tiếng Việt để chủ đội chọn đúng người và chống ghost.',
        '- requiredSkills: mảng 3 đến 4 tag kỹ năng chuẩn hóa ngắn gọn cho /pool.',
        '- socialCaption: đoạn caption tiếng Việt ngắn (3-4 dòng) để đăng Facebook/Discord kèm ảnh Team-Up Card có mã QR và link ứng tuyển.',
        '',
        `Giải đấu: ${body.competition || 'HACK@HUSTLY 2026'}`,
        `Tên đội: ${body.teamName || 'Đội thi'}`,
        `Team hiện có: ${body.currentTeamSummary || 'Chưa rõ'}`,
        `Vị trí thiếu: ${(body.missingRoles || []).join(', ') || 'Chưa rõ'}`,
        `Mức cam kết: ${body.commitment || 'Tryhard'}`,
      ].join('\n');

  const parsed = await callGeminiJson<Partial<AssistResponse>>(prompt, 0.5);
  if (
    !parsed ||
    !Array.isArray(parsed.screeningQuestions) ||
    parsed.screeningQuestions.length < 2 ||
    typeof parsed.socialCaption !== 'string'
  ) {
    return NextResponse.json(fallback);
  }

  const maxMembers: TeamSizeLimit =
    parsed.maxMembers === 2 ? 2 : parsed.maxMembers === 3 ? 3 : fallback.maxMembers ?? 3;
  const rawCur =
    typeof parsed.currentMembers === 'number' ? Math.round(parsed.currentMembers) : fallback.currentMembers ?? 2;
  const currentMembers = Math.max(1, Math.min(rawCur, maxMembers - 1));

  const commitment: CommitmentLevel =
    parsed.commitment === 'Trải nghiệm'
      ? 'Trải nghiệm'
      : parsed.commitment === 'Tryhard'
        ? 'Tryhard'
        : fallback.commitment ?? 'Tryhard';

  const missingRoles =
    Array.isArray(parsed.missingRoles) && parsed.missingRoles.length > 0
      ? parsed.missingRoles.map((s) => String(s).trim()).filter(Boolean).slice(0, 2)
      : fallback.missingRoles;

  const requiredSkills =
    Array.isArray(parsed.requiredSkills) && parsed.requiredSkills.length > 0
      ? parsed.requiredSkills.map((s) => String(s).trim()).filter(Boolean).slice(0, 4)
      : fallback.requiredSkills;

  const payload: AssistResponse = {
    teamName:
      typeof parsed.teamName === 'string' && parsed.teamName.trim()
        ? parsed.teamName.trim()
        : fallback.teamName,
    competition:
      typeof parsed.competition === 'string' && parsed.competition.trim()
        ? parsed.competition.trim()
        : fallback.competition,
    currentTeamSummary:
      typeof parsed.currentTeamSummary === 'string' && parsed.currentTeamSummary.trim()
        ? parsed.currentTeamSummary.trim()
        : fallback.currentTeamSummary,
    currentMembers,
    maxMembers,
    missingRoles,
    commitment,
    screeningQuestions: [
      String(parsed.screeningQuestions[0]).trim(),
      String(parsed.screeningQuestions[1]).trim(),
    ],
    requiredSkills,
    socialCaption: parsed.socialCaption.trim(),
    mode: 'gemini',
  };

  return NextResponse.json(payload);
}
