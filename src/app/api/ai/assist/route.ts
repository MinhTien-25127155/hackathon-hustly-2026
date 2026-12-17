// src/app/api/ai/assist/route.ts -- TypeScript / AI Team-Up assist endpoint / Next.js Route Handler
import { NextResponse } from 'next/server';
import type { CommitmentLevel } from '@/lib/types';

interface AssistRequest {
  competition?: string;
  teamName?: string;
  currentTeamSummary?: string;
  missingRoles?: string[];
  commitment?: CommitmentLevel;
}

interface AssistResponse {
  screeningQuestions: [string, string];
  requiredSkills: string[];
  socialCaption: string;
  mode: 'gemini' | 'fallback';
}

function buildFallbackSuggestion(body: AssistRequest): AssistResponse {
  const competition = body.competition?.trim() || 'HACK@HUSTLY 2026';
  const teamName = body.teamName?.trim() || 'Team mình';
  const roles =
    body.missingRoles && body.missingRoles.length > 0
      ? body.missingRoles
      : ['Frontend / AI Builder'];
  const roleLabel = roles.join(', ');
  const commitment = body.commitment === 'Trải nghiệm' ? 'Trải nghiệm' : 'Tryhard';

  const roleLower = roleLabel.toLowerCase();
  const skills: string[] = [];
  if (roleLower.includes('front') || roleLower.includes('web') || roleLower.includes('react')) {
    skills.push('React / Next.js', 'Tailwind CSS', 'Deploy Vercel');
  }
  if (roleLower.includes('ai') || roleLower.includes('back') || roleLower.includes('data')) {
    skills.push('LLM API', 'TypeScript / Python', 'Prompting');
  }
  if (roleLower.includes('ui') || roleLower.includes('ux') || roleLower.includes('design')) {
    skills.push('Figma', 'Prototype Flow', 'UI Polish');
  }
  if (roleLower.includes('pitch') || roleLower.includes('product') || roleLower.includes('biz')) {
    skills.push('Product Insight', 'Founder Memo', 'Demo Storytelling');
  }
  if (skills.length === 0) {
    skills.push('Chủ động', 'Làm việc nhóm nhanh', 'Đúng deadline');
  }

  const q1 = `Với vị trí ${roleLabel}, bạn từng tự tay làm phần nào tương tự chưa? Cho team xin 1-2 dòng mô tả nhanh.`;
  const q2 =
    commitment === 'Tryhard'
      ? `Team chạy chế độ Tryhard đến hạn nộp — bạn có thể ngồi call & ship cùng nhóm khung giờ nào từ hôm nay?`
      : `Team ưu tiên học hỏi và làm gọn gàng đúng hạn — bạn muốn phụ trách phần nào và rảnh khung giờ nào?`;

  const socialCaption = [
    `[${competition}] ${teamName} đang tìm +1 mảnh ghép ${roleLabel} (${commitment})!`,
    body.currentTeamSummary?.trim()
      ? `Team hiện có: ${body.currentTeamSummary.trim()}.`
      : '',
    `Kỹ năng ưu tiên: ${skills.slice(0, 4).join(', ')}.`,
    `Xem đủ thông tin & ứng tuyển nhanh trong 30 giây tại link bên dưới (không cần inbox hỏi lặp):`,
  ]
    .filter(Boolean)
    .join('\n');

  return {
    screeningQuestions: [q1, q2],
    requiredSkills: skills.slice(0, 4),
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

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  const model = process.env.GEMINI_MODEL?.trim() || 'gemini-2.5-flash';

  if (!apiKey) {
    return NextResponse.json(buildFallbackSuggestion(body));
  }

  const prompt = [
    'Bạn là trợ lý ghép đội cho nền tảng thi đấu sinh viên hustlyspace.',
    'Trả về DUY NHẤT JSON hợp lệ (không markdown fence) gồm 3 trường:',
    '- screeningQuestions: mảng đúng 2 câu hỏi lọc ngắn gọn, thực chiến bằng tiếng Việt để chủ đội chọn đúng người.',
    '- requiredSkills: mảng 3 đến 4 tag kỹ năng ngắn gọn.',
    '- socialCaption: đoạn caption tiếng Việt ngắn (3-4 dòng) để đăng Facebook/Discord kèm ảnh Team-Up Card và link ứng tuyển.',
    '',
    `Giải đấu: ${body.competition || 'HACK@HUSTLY 2026'}`,
    `Tên đội: ${body.teamName || 'Đội thi'}`,
    `Team hiện có: ${body.currentTeamSummary || 'Chưa rõ'}`,
    `Vị trí thiếu: ${(body.missingRoles || []).join(', ') || 'Chưa rõ'}`,
    `Mức cam kết: ${body.commitment || 'Tryhard'}`,
  ].join('\n');

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: 'application/json',
            temperature: 0.6,
          },
        }),
      }
    );

    if (!res.ok) {
      return NextResponse.json(buildFallbackSuggestion(body));
    }

    const data = (await res.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };
    const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) {
      return NextResponse.json(buildFallbackSuggestion(body));
    }

    const parsed = JSON.parse(rawText) as Partial<AssistResponse>;
    if (
      !Array.isArray(parsed.screeningQuestions) ||
      parsed.screeningQuestions.length < 2 ||
      typeof parsed.socialCaption !== 'string'
    ) {
      return NextResponse.json(buildFallbackSuggestion(body));
    }

    const skills = Array.isArray(parsed.requiredSkills)
      ? parsed.requiredSkills.map((s) => String(s).trim()).filter(Boolean).slice(0, 5)
      : buildFallbackSuggestion(body).requiredSkills;

    const payload: AssistResponse = {
      screeningQuestions: [
        String(parsed.screeningQuestions[0]).trim(),
        String(parsed.screeningQuestions[1]).trim(),
      ],
      requiredSkills: skills,
      socialCaption: parsed.socialCaption.trim(),
      mode: 'gemini',
    };

    return NextResponse.json(payload);
  } catch {
    return NextResponse.json(buildFallbackSuggestion(body));
  }
}
