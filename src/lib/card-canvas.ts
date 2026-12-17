// src/lib/card-canvas.ts -- TypeScript / 1200x630 PNG Team-Up Card renderer / browser Canvas

import type { CommitmentLevel, TeamSizeLimit } from './types';

export interface CardRenderData {
  name: string;
  competition: string;
  currentTeamSummary: string;
  currentMembers: number;
  maxMembers: TeamSizeLimit;
  missingRoles: string[];
  requiredSkills: string[];
  commitment: CommitmentLevel;
  screeningQuestions: [string, string];
  joinUrl: string;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [''];

  const lines: string[] = [];
  let current = words[0];

  for (let i = 1; i < words.length; i += 1) {
    const candidate = `${current} ${words[i]}`;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      lines.push(current);
      current = words[i];
      if (lines.length === maxLines - 1) break;
    }
  }
  lines.push(current);

  if (lines.length > maxLines) {
    lines.length = maxLines;
  }
  const lastIdx = lines.length - 1;
  while (
    ctx.measureText(lines[lastIdx]).width > maxWidth &&
    lines[lastIdx].length > 3
  ) {
    lines[lastIdx] = `${lines[lastIdx].slice(0, -4)}…`;
  }
  return lines;
}

export function renderTeamCardToDataUrl(data: CardRenderData): string {
  const width = 1200;
  const height = 630;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Không khởi tạo được Canvas 2D để xuất ảnh.');
  }

  // Deep navy background inspired by HACK@HUSTLY booklet
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#071928');
  bg.addColorStop(1, '#0d2b44');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Top & bottom subtle pixel accent stripes
  const stripeW = 24;
  for (let x = 0; x < width; x += stripeW) {
    ctx.fillStyle = (x / stripeW) % 2 === 0 ? '#FF5A36' : '#38BDF8';
    ctx.fillRect(x, 0, stripeW - 6, 8);
    ctx.fillRect(x, height - 8, stripeW - 6, 8);
  }

  // Main outer frame
  drawRoundedRect(ctx, 44, 38, width - 88, height - 76, 22);
  ctx.fillStyle = 'rgba(13, 38, 60, 0.92)';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
  ctx.stroke();

  // Competition pill
  const compLabel = (data.competition || 'HACK@HUSTLY 2026').toUpperCase();
  ctx.font = '700 18px "Segoe UI", system-ui, sans-serif';
  const compW = Math.min(460, ctx.measureText(compLabel).width + 40);
  drawRoundedRect(ctx, 80, 72, compW, 38, 19);
  ctx.fillStyle = '#BDE6F1';
  ctx.fill();
  ctx.fillStyle = '#071928';
  ctx.fillText(compLabel, 100, 97);

  // Commitment badge
  const isTryhard = data.commitment === 'Tryhard';
  const badgeText = isTryhard ? 'TRYHARD' : 'TRẢI NGHIỆM';
  const badgeW = ctx.measureText(badgeText).width + 38;
  drawRoundedRect(ctx, 80 + compW + 16, 72, badgeW, 38, 19);
  ctx.fillStyle = isTryhard ? '#FF5A36' : '#0EA5E9';
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText(badgeText, 80 + compW + 35, 97);

  // Slot pill on right
  const slotText = `TEAM ${data.currentMembers}/${data.maxMembers} · TÌM +${Math.max(1, data.maxMembers - data.currentMembers)}`;
  ctx.font = '700 18px "Consolas", monospace';
  const slotW = ctx.measureText(slotText).width + 36;
  drawRoundedRect(ctx, width - 80 - slotW, 72, slotW, 38, 12);
  ctx.fillStyle = 'rgba(255, 90, 54, 0.16)';
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = '#FF5A36';
  ctx.stroke();
  ctx.fillStyle = '#FF8A6B';
  ctx.fillText(slotText, width - 80 - slotW + 18, 97);

  // Team Name
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 48px "Segoe UI", system-ui, sans-serif';
  const nameLines = wrapLines(ctx, data.name || 'Tên đội của bạn', 1020, 1);
  ctx.fillText(nameLines[0], 80, 174);

  // Missing roles headline
  const missingText =
    data.missingRoles.length > 0
      ? `ĐANG TÌM: ${data.missingRoles.join(' · ')}`
      : 'ĐANG TÌM ĐỒNG ĐỘI PHÙ HỢP';
  ctx.fillStyle = '#FF6B47';
  ctx.font = '700 24px "Segoe UI", system-ui, sans-serif';
  const roleLines = wrapLines(ctx, missingText, 1020, 1);
  ctx.fillText(roleLines[0], 80, 218);

  // Left card: Team info & skills
  drawRoundedRect(ctx, 80, 248, 520, 224, 16);
  ctx.fillStyle = 'rgba(7, 25, 40, 0.72)';
  ctx.fill();
  ctx.lineWidth = 1;
  ctx.strokeStyle = 'rgba(189, 230, 241, 0.25)';
  ctx.stroke();

  ctx.fillStyle = '#7DD3FC';
  ctx.font = '700 16px "Consolas", monospace';
  ctx.fillText('TEAM HIỆN CÓ', 104, 282);

  ctx.fillStyle = '#E2E8F0';
  ctx.font = '500 20px "Segoe UI", system-ui, sans-serif';
  const summaryLines = wrapLines(
    ctx,
    data.currentTeamSummary || '2 thành viên đang sẵn sàng build sản phẩm.',
    472,
    2
  );
  summaryLines.forEach((line, idx) => {
    ctx.fillText(line, 104, 314 + idx * 28);
  });

  ctx.fillStyle = '#7DD3FC';
  ctx.font = '700 16px "Consolas", monospace';
  ctx.fillText('KỸ NĂNG CẦN TÌM', 104, 392);

  const skills = (data.requiredSkills.length > 0 ? data.requiredSkills : ['Chủ động', 'Đúng deadline']).slice(0, 5);
  let chipX = 104;
  let chipY = 412;
  ctx.font = '600 16px "Segoe UI", system-ui, sans-serif';
  for (const skill of skills) {
    const chipW = ctx.measureText(skill).width + 24;
    if (chipX + chipW > 576) {
      chipX = 104;
      chipY += 36;
      if (chipY > 448) break;
    }
    drawRoundedRect(ctx, chipX, chipY, chipW, 30, 8);
    ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
    ctx.fill();
    ctx.fillStyle = '#BAE6FD';
    ctx.fillText(skill, chipX + 12, chipY + 20);
    chipX += chipW + 10;
  }

  // Right card: 2 screening questions
  drawRoundedRect(ctx, 624, 248, 496, 224, 16);
  ctx.fillStyle = 'rgba(7, 25, 40, 0.72)';
  ctx.fill();
  ctx.lineWidth = 1;
  ctx.strokeStyle = 'rgba(255, 90, 54, 0.35)';
  ctx.stroke();

  ctx.fillStyle = '#FF8A6B';
  ctx.font = '700 16px "Consolas", monospace';
  ctx.fillText('2 CÂU HỎI LỌC NHANH KHI ỨNG TUYỂN', 648, 282);

  ctx.fillStyle = '#F8FAFC';
  ctx.font = '500 18px "Segoe UI", system-ui, sans-serif';
  const q1Lines = wrapLines(ctx, `1. ${data.screeningQuestions[0] || 'Bạn mạnh nhất mảng nào?'}`, 448, 2);
  q1Lines.forEach((line, idx) => {
    ctx.fillText(line, 648, 316 + idx * 25);
  });

  const q2Lines = wrapLines(ctx, `2. ${data.screeningQuestions[1] || 'Bạn rảnh khung giờ nào để cùng build?'}`, 448, 2);
  q2Lines.forEach((line, idx) => {
    ctx.fillText(line, 648, 392 + idx * 25);
  });

  // Footer CTA bar
  drawRoundedRect(ctx, 80, 496, 1040, 62, 14);
  ctx.fillStyle = '#FF5A36';
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 20px "Segoe UI", system-ui, sans-serif';
  ctx.fillText('ỨNG TUYỂN TRỰC TIẾP · KHÔNG CẦN INBOX HỎI LẶP:', 106, 534);

  ctx.font = '700 19px "Consolas", monospace';
  const shortUrl = data.joinUrl.replace(/^https?:\/\//, '');
  const urlLines = wrapLines(ctx, shortUrl, 440, 1);
  ctx.fillStyle = '#071928';
  ctx.fillText(urlLines[0], 640, 534);

  return canvas.toDataURL('image/png');
}
