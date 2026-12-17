// src/app/api/ai/match/route.ts -- TypeScript / AI Touchpoint 3: Solo participant natural-language Top 3 team matcher
import { NextResponse } from 'next/server';
import { callGeminiJson } from '@/lib/gemini';
import type { CommitmentLevel, SoloMatchRecommendation } from '@/lib/types';

interface CandidateTeam {
  slug: string;
  name: string;
  currentTeamSummary: string;
  currentMembers: number;
  maxMembers: number;
  missingRoles: string[];
  requiredSkills: string[];
  commitment: CommitmentLevel;
  note?: string;
}

interface MatchRequest {
  intro?: string;
  teams?: CandidateTeam[];
}

interface MatchResponse {
  recommendations: SoloMatchRecommendation[];
  mode: 'gemini' | 'fallback';
}

function buildFallbackMatch(intro: string, teams: CandidateTeam[]): MatchResponse {
  const lower = intro.toLowerCase();
  const wantsTryhard = /(tryhard|đánh giải|giải nhất|ăn giải|tới bến|full)/i.test(intro);
  const wantsChill = /(trải nghiệm|học hỏi|vui|nhẹ nhàng)/i.test(intro) && !wantsTryhard;

  const keywords: Array<{ pattern: RegExp; tags: string[] }> = [
    { pattern: /(figma|ui|ux|design|slide|canva)/i, tags: ['figma', 'ui', 'ux', 'design', 'slide'] },
    { pattern: /(react|next|front|fe\b|tailwind|html|css|web)/i, tags: ['react', 'next', 'front', 'tailwind', 'web', 'vercel'] },
    { pattern: /(ai\b|llm|gemini|openai|python|back|be\b|supabase|node|data|api)/i, tags: ['ai', 'gemini', 'backend', 'supabase', 'typescript', 'python', 'api'] },
    { pattern: /(pitch|memo|product|pm\b|biz|kinh tế|marketing|research|thuyết trình|video|capcut)/i, tags: ['pitch', 'product', 'memo', 'business', 'growth', 'video', 'research'] },
  ];

  const userTags = new Set<string>();
  for (const group of keywords) {
    if (group.pattern.test(lower)) {
      group.tags.forEach((t) => userTags.add(t));
    }
  }
  lower
    .split(/[^a-z0-9à-ỹ]+/i)
    .filter((w) => w.length >= 3)
    .forEach((w) => userTags.add(w));

  const scored = teams.map((t) => {
    const teamText = [
      ...t.missingRoles,
      ...t.requiredSkills,
      t.note ?? '',
    ]
      .join(' ')
      .toLowerCase();

    let score = 52;
    const matchedReasons: string[] = [];

    for (const role of t.missingRoles) {
      const hit = role
        .toLowerCase()
        .split(/[^a-z0-9à-ỹ]+/i)
        .filter((w) => w.length >= 2)
        .some((w) => userTags.has(w) || lower.includes(w));
      if (hit) {
        score += 20;
        matchedReasons.push(`đang thiếu đúng vai trò ${role}`);
      }
    }

    const matchedSkills = t.requiredSkills.filter((sk) =>
      sk
        .toLowerCase()
        .split(/[^a-z0-9à-ỹ]+/i)
        .filter((w) => w.length >= 2)
        .some((w) => userTags.has(w) || lower.includes(w))
    );
    if (matchedSkills.length > 0) {
      score += Math.min(18, matchedSkills.length * 8);
      matchedReasons.push(`trùng kỹ năng ${matchedSkills.slice(0, 2).join(', ')}`);
    }

    if (wantsTryhard && t.commitment === 'Tryhard') {
      score += 8;
      matchedReasons.push('cùng nhịp Tryhard đánh giải');
    } else if (wantsChill && t.commitment === 'Trải nghiệm') {
      score += 8;
      matchedReasons.push('cùng mục tiêu Trải nghiệm');
    } else if (wantsTryhard && t.commitment === 'Trải nghiệm') {
      score -= 8;
    }

    if (matchedReasons.length === 0 && teamText.length > 0) {
      matchedReasons.push(`đang tuyển ${t.missingRoles.join(', ')} (${t.commitment})`);
    }

    return {
      slug: t.slug,
      teamName: t.name,
      matchScore: Math.max(40, Math.min(97, score)),
      reason: `Hợp vì đội ${matchedReasons.slice(0, 2).join(' và ')}.`,
    };
  });

  scored.sort((a, b) => b.matchScore - a.matchScore);
  return {
    recommendations: scored.slice(0, 3),
    mode: 'fallback',
  };
}

export async function POST(request: Request) {
  let body: MatchRequest = {};
  try {
    body = (await request.json()) as MatchRequest;
  } catch {
    return NextResponse.json({ error: 'Payload không hợp lệ.' }, { status: 400 });
  }

  const intro = body.intro?.trim() || '';
  const teams = Array.isArray(body.teams) ? body.teams : [];

  if (!intro) {
    return NextResponse.json(
      { error: 'Vui lòng nhập 1 câu giới thiệu kỹ năng & mục tiêu của bạn.' },
      { status: 400 }
    );
  }
  if (teams.length === 0) {
    return NextResponse.json({ recommendations: [], mode: 'fallback' });
  }

  const fallback = buildFallbackMatch(intro, teams);

  const compactTeams = teams.slice(0, 20).map((t) => ({
    slug: t.slug,
    name: t.name,
    have: t.currentTeamSummary,
    missingRoles: t.missingRoles,
    skills: t.requiredSkills,
    commitment: t.commitment,
    slots: `${t.currentMembers}/${t.maxMembers}`,
  }));

  const prompt = [
    'Bạn là công cụ AI Solo Match trên /pool của hustlyspace, giúp thí sinh đi lẻ (solo) tìm nhanh Top 3 đội đang tuyển phù hợp nhất.',
    'Chỉ được chọn slug có mặt trong danh sách đội bên dưới. Sắp xếp từ khớp nhất đến thứ 3.',
    'Trả về DUY NHẤT JSON hợp lệ có dạng:',
    '{ "recommendations": [ { "slug": "...", "teamName": "...", "matchScore": 88, "reason": "1 câu tiếng Việt ngắn gọn giải thích vì sao hợp" } ] }',
    '',
    `Giới thiệu của thí sinh solo: """${intro}"""`,
    `Danh sách đội đang tuyển: ${JSON.stringify(compactTeams)}`,
  ].join('\n');

  const parsed = await callGeminiJson<{
    recommendations?: Array<Partial<SoloMatchRecommendation>>;
  }>(prompt, 0.35);

  if (!parsed || !Array.isArray(parsed.recommendations) || parsed.recommendations.length === 0) {
    return NextResponse.json(fallback);
  }

  const bySlug = new Map(teams.map((t) => [t.slug, t]));
  const valid: SoloMatchRecommendation[] = [];
  const seen = new Set<string>();

  for (const item of parsed.recommendations) {
    const slug = typeof item.slug === 'string' ? item.slug.trim() : '';
    const team = bySlug.get(slug);
    if (!team || seen.has(slug)) continue;
    seen.add(slug);
    valid.push({
      slug: team.slug,
      teamName: team.name,
      matchScore:
        typeof item.matchScore === 'number'
          ? Math.max(0, Math.min(100, Math.round(item.matchScore)))
          : 82,
      reason:
        typeof item.reason === 'string' && item.reason.trim()
          ? item.reason.trim()
          : `Đang tuyển đúng nhóm vai trò ${team.missingRoles.join(', ')}.`,
    });
    if (valid.length >= 3) break;
  }

  if (valid.length === 0) {
    return NextResponse.json(fallback);
  }

  return NextResponse.json({
    recommendations: valid,
    mode: 'gemini',
  } satisfies MatchResponse);
}
