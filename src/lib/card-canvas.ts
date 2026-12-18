// src/lib/card-canvas.ts -- TypeScript / 1200x630 PNG Team-Up Card renderer with real scannable QR code
import QRCode from 'qrcode';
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

export async function generateQrDataUrl(url: string, size = 180): Promise<string> {
  return QRCode.toDataURL(url, {
    width: size,
    margin: 2,
    errorCorrectionLevel: 'M',
    color: {
      dark: '#071928',
      light: '#FFFFFF',
    },
  });
}

export async function renderTeamCardToDataUrl(data: CardRenderData): Promise<string> {
  const width = 1200;
  const height = 630;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Không khởi tạo được Canvas 2D để xuất ảnh.');
  }

  // Deep navy background matching HACK@HUSTLY booklet
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#071928');
  bg.addColorStop(1, '#0d2b44');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Top & bottom accent stripes
  const stripeW = 24;
  for (let x = 0; x < width; x += stripeW) {
    ctx.fillStyle = (x / stripeW) % 2 === 0 ? '#FF5A36' : '#38BDF8';
    ctx.fillRect(x, 0, stripeW - 6, 8);
    ctx.fillRect(x, height - 8, stripeW - 6, 8);
  }

  // Main outer frame
  drawRoundedRect(ctx, 40, 34, width - 80, height - 68, 22);
  ctx.fillStyle = 'rgba(13, 38, 60, 0.94)';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
  ctx.stroke();

  // Competition pill
  const compLabel = (data.competition || 'HACK@HUSTLY 2026').toUpperCase();
  ctx.font = '700 17px "Be Vietnam Pro", "Segoe UI", system-ui, sans-serif';
  const compW = Math.min(400, ctx.measureText(compLabel).width + 36);
  drawRoundedRect(ctx, 74, 66, compW, 36, 18);
  ctx.fillStyle = '#BDE6F1';
  ctx.fill();
  ctx.fillStyle = '#071928';
  ctx.fillText(compLabel, 92, 90);

  // Commitment badge
  const isTryhard = data.commitment === 'Tryhard';
  const badgeText = isTryhard ? 'TRYHARD' : 'TRẢI NGHIỆM';
  const badgeW = ctx.measureText(badgeText).width + 34;
  drawRoundedRect(ctx, 74 + compW + 14, 66, badgeW, 36, 18);
  ctx.fillStyle = isTryhard ? '#FF5A36' : '#0EA5E9';
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText(badgeText, 74 + compW + 31, 90);

  // Slot pill on right
  const slotText = `TEAM ${data.currentMembers}/${data.maxMembers} · TÌM +${Math.max(1, data.maxMembers - data.currentMembers)}`;
  ctx.font = '700 17px "JetBrains Mono", "Consolas", monospace';
  const slotW = ctx.measureText(slotText).width + 32;
  drawRoundedRect(ctx, width - 74 - slotW, 66, slotW, 36, 12);
  ctx.fillStyle = 'rgba(255, 90, 54, 0.16)';
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = '#FF5A36';
  ctx.stroke();
  ctx.fillStyle = '#FF8A6B';
  ctx.fillText(slotText, width - 74 - slotW + 16, 90);

  // Team Name
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 44px "Be Vietnam Pro", "Segoe UI", system-ui, sans-serif';
  const nameLines = wrapLines(ctx, data.name || 'Tên đội của bạn', 800, 1);
  ctx.fillText(nameLines[0], 74, 162);

  // Missing roles headline
  const missingText =
    data.missingRoles.length > 0
      ? `ĐANG TÌM: ${data.missingRoles.join(' · ')}`
      : 'ĐANG TÌM ĐỒNG ĐỘI PHÙ HỢP';
  ctx.fillStyle = '#FF6B47';
  ctx.font = '700 22px "Be Vietnam Pro", "Segoe UI", system-ui, sans-serif';
  const roleLines = wrapLines(ctx, missingText, 800, 1);
  ctx.fillText(roleLines[0], 74, 202);

  // Left card: Team info & skills (x=74, w=412)
  drawRoundedRect(ctx, 74, 232, 412, 238, 16);
  ctx.fillStyle = 'rgba(7, 25, 40, 0.78)';
  ctx.fill();
  ctx.lineWidth = 1;
  ctx.strokeStyle = 'rgba(189, 230, 241, 0.25)';
  ctx.stroke();

  ctx.fillStyle = '#7DD3FC';
  ctx.font = '700 14px "JetBrains Mono", "Consolas", monospace';
  ctx.fillText('TEAM HIỆN CÓ', 96, 264);

  ctx.fillStyle = '#E2E8F0';
  ctx.font = '500 18px "Be Vietnam Pro", "Segoe UI", system-ui, sans-serif';
  const summaryLines = wrapLines(
    ctx,
    data.currentTeamSummary || '2 thành viên đang sẵn sàng build sản phẩm.',
    368,
    2
  );
  summaryLines.forEach((line, idx) => {
    ctx.fillText(line, 96, 294 + idx * 26);
  });

  ctx.fillStyle = '#7DD3FC';
  ctx.font = '700 14px "JetBrains Mono", "Consolas", monospace';
  ctx.fillText('KỸ NĂNG ƯU TIÊN', 96, 368);

  const skills = (
    data.requiredSkills.length > 0 ? data.requiredSkills : ['Chủ động', 'Đúng deadline']
  ).slice(0, 5);
  let chipX = 96;
  let chipY = 384;
  ctx.font = '600 15px "Be Vietnam Pro", "Segoe UI", system-ui, sans-serif';
  for (const skill of skills) {
    const chipW = Math.min(180, ctx.measureText(skill).width + 22);
    if (chipX + chipW > 466) {
      chipX = 96;
      chipY += 36;
      if (chipY > 426) break;
    }
    drawRoundedRect(ctx, chipX, chipY, chipW, 28, 8);
    ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
    ctx.fill();
    ctx.fillStyle = '#BAE6FD';
    ctx.fillText(skill, chipX + 11, chipY + 19);
    chipX += chipW + 8;
  }

  // Middle card: 2 screening questions (x=504, w=404)
  drawRoundedRect(ctx, 504, 232, 404, 238, 16);
  ctx.fillStyle = 'rgba(7, 25, 40, 0.78)';
  ctx.fill();
  ctx.lineWidth = 1;
  ctx.strokeStyle = 'rgba(255, 90, 54, 0.35)';
  ctx.stroke();

  ctx.fillStyle = '#FF8A6B';
  ctx.font = '700 14px "JetBrains Mono", "Consolas", monospace';
  ctx.fillText('2 CÂU HỎI LỌC NHANH', 526, 264);

  ctx.fillStyle = '#F8FAFC';
  ctx.font = '500 16px "Be Vietnam Pro", "Segoe UI", system-ui, sans-serif';
  const q1Lines = wrapLines(
    ctx,
    `1. ${data.screeningQuestions[0] || 'Bạn mạnh nhất mảng nào?'}`,
    360,
    3
  );
  q1Lines.forEach((line, idx) => {
    ctx.fillText(line, 526, 294 + idx * 23);
  });

  const q2Lines = wrapLines(
    ctx,
    `2. ${data.screeningQuestions[1] || 'Bạn rảnh khung giờ nào để cùng build?'}`,
    360,
    3
  );
  q2Lines.forEach((line, idx) => {
    ctx.fillText(line, 526, 384 + idx * 23);
  });

  // Right card: Real scannable QR code (x=926, w=200)
  drawRoundedRect(ctx, 926, 232, 200, 238, 16);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#FF5A36';
  ctx.stroke();

  const qrCanvas = document.createElement('canvas');
  await QRCode.toCanvas(qrCanvas, data.joinUrl, {
    width: 168,
    margin: 1,
    errorCorrectionLevel: 'M',
    color: {
      dark: '#071928',
      light: '#FFFFFF',
    },
  });
  ctx.drawImage(qrCanvas, 942, 246, 168, 168);

  ctx.fillStyle = '#071928';
  ctx.font = '800 13px "JetBrains Mono", "Consolas", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('QUÉT QR ỨNG TUYỂN', 1026, 438);
  ctx.fillStyle = '#FF5A36';
  ctx.font = '700 12px "Be Vietnam Pro", "Segoe UI", system-ui, sans-serif';
  ctx.fillText('30 giây · không inbox lặp', 1026, 458);
  ctx.textAlign = 'left';

  // Footer CTA bar (dynamically bounded so long Vercel URLs never collide with right watermark)
  drawRoundedRect(ctx, 74, 492, 1052, 66, 14);
  ctx.fillStyle = '#FF5A36';
  ctx.fill();

  const watermarkText = 'hustlyspace.com · Pool 2.0';
  ctx.font = '700 14px "JetBrains Mono", "Consolas", monospace';
  const watermarkWidth = ctx.measureText(watermarkText).width;
  const watermarkX = 1102;

  const ctaPrefix = 'ỨNG TUYỂN:';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 17px "Be Vietnam Pro", "Segoe UI", system-ui, sans-serif';
  ctx.fillText(ctaPrefix, 98, 531);
  const urlX = 98 + Math.ceil(ctx.measureText(ctaPrefix).width) + 14;
  const maxUrlWidth = Math.max(240, watermarkX - watermarkWidth - urlX - 24);

  ctx.font = '700 16px "JetBrains Mono", "Consolas", monospace';
  const shortUrl = data.joinUrl.replace(/^https?:\/\//, '');
  const urlLines = wrapLines(ctx, shortUrl, maxUrlWidth, 1);
  ctx.fillStyle = '#071928';
  ctx.fillText(urlLines[0], urlX, 531);

  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.font = '700 14px "JetBrains Mono", "Consolas", monospace';
  ctx.textAlign = 'right';
  ctx.fillText(watermarkText, watermarkX, 531);
  ctx.textAlign = 'left';

  return canvas.toDataURL('image/png');
}
