/**
 * Client-side AI Profile Package Generator.
 * Transforms generated profile pictures into various formats using HTML5 Canvas API.
 */

// Helper to load image
export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

// 1. LinkedIn용 프로필 사진 (400x400, 그라데이션 원형 링 데코레이션)
export async function generateLinkedInProfile(imageSrc: string): Promise<string> {
  const img = await loadImage(imageSrc);
  const canvas = document.createElement("canvas");
  canvas.width = 400;
  canvas.height = 400;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas context is null");

  // Draw background circular gradient
  const grad = ctx.createLinearGradient(0, 0, 400, 400);
  grad.addColorStop(0, "#0077b5"); // LinkedIn Blue
  grad.addColorStop(0.5, "#868686");
  grad.addColorStop(1, "#31a9e1");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 400, 400);

  // Draw white ring
  ctx.beginPath();
  ctx.arc(200, 200, 186, 0, Math.PI * 2);
  ctx.fillStyle = "#ffffff";
  ctx.fill();

  // Draw circular cropped profile photo
  ctx.save();
  ctx.beginPath();
  ctx.arc(200, 200, 178, 0, Math.PI * 2);
  ctx.clip();

  // Draw image cover-cropped
  const ratio = img.width / img.height;
  let dw = 356;
  let dh = 356;
  let dx = 22;
  let dy = 22;
  if (ratio > 1) {
    dw = 356 * ratio;
    dx = 200 - dw / 2;
  } else {
    dh = 356 / ratio;
    dy = 200 - dh / 2 - 15; // bias slightly upward
  }
  ctx.drawImage(img, dx, dy, dw, dh);
  ctx.restore();

  // LinkedIn text decoration banner at the bottom (optional premium touch)
  ctx.fillStyle = "rgba(0, 119, 181, 0.9)";
  ctx.fillRect(100, 340, 200, 30);
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 2;
  ctx.strokeRect(100, 340, 200, 30);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 11px Inter, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("OPEN TO WORK", 200, 355);

  return canvas.toDataURL("image/png");
}

// 2. 이력서용 사진 (300x400, 3:4 비율, 액자식 깔끔한 회색 프레임)
export async function generateResumePhoto(imageSrc: string): Promise<string> {
  const img = await loadImage(imageSrc);
  const canvas = document.createElement("canvas");
  canvas.width = 300;
  canvas.height = 400;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas context is null");

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 300, 400);

  // Draw image crop
  const cellRatio = 3 / 4;
  const imgRatio = img.width / img.height;
  let sx = 0, sy = 0, sw = img.width, sh = img.height;
  if (imgRatio > cellRatio) {
    sw = img.height * cellRatio;
    sx = (img.width - sw) / 2;
  } else {
    sh = img.width / cellRatio;
    sy = (img.height - sh) / 6; // bias crop upward
  }

  // Draw image inset by 10px padding
  ctx.drawImage(img, sx, sy, sw, sh, 10, 10, 280, 380);

  // Elegant inner borders
  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 1;
  ctx.strokeRect(10, 10, 280, 380);

  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 1;
  ctx.strokeRect(0, 0, 300, 400);

  return canvas.toDataURL("image/png");
}

// 3. 여권/비자 규격 (350x450)
export async function generatePassportVisaCut(imageSrc: string): Promise<string> {
  const img = await loadImage(imageSrc);
  const canvas = document.createElement("canvas");
  canvas.width = 350;
  canvas.height = 450;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas context is null");

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 350, 450);

  // Passport ratio (3.5 : 4.5)
  const cellRatio = 3.5 / 4.5;
  const imgRatio = img.width / img.height;
  let sx = 0, sy = 0, sw = img.width, sh = img.height;
  if (imgRatio > cellRatio) {
    sw = img.height * cellRatio;
    sx = (img.width - sw) / 2;
  } else {
    sh = img.width / cellRatio;
    sy = (img.height - sh) / 8; // bias upward to capture face correctly
  }

  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, 350, 450);

  // Add micro white outline
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 4;
  ctx.strokeRect(0, 0, 350, 450);

  return canvas.toDataURL("image/png");
}

// 4. 이메일 서명용 프로필 (600x200 가로형 카드)
export async function generateEmailSignature(
  imageSrc: string,
  info: { name: string; title: string; email: string }
): Promise<string> {
  const img = await loadImage(imageSrc);
  const canvas = document.createElement("canvas");
  canvas.width = 600;
  canvas.height = 200;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas context is null");

  // Glassmorphic / Modern Dark slate background
  ctx.fillStyle = "#0f172a"; // Slate 900
  ctx.fillRect(0, 0, 600, 200);

  // Background accent light
  const grad = ctx.createRadialGradient(500, 100, 10, 500, 100, 200);
  grad.addColorStop(0, "rgba(99, 102, 241, 0.15)"); // Indigo glow
  grad.addColorStop(1, "rgba(15, 23, 42, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 600, 200);

  // Left circle photo
  ctx.save();
  ctx.beginPath();
  ctx.arc(100, 100, 70, 0, Math.PI * 2);
  ctx.clip();

  const ratio = img.width / img.height;
  let dw = 140;
  let dh = 140;
  let dx = 30;
  let dy = 30;
  if (ratio > 1) {
    dw = 140 * ratio;
    dx = 100 - dw / 2;
  } else {
    dh = 140 / ratio;
    dy = 100 - dh / 2 - 5;
  }
  ctx.drawImage(img, dx, dy, dw, dh);
  ctx.restore();

  // White thin circle border
  ctx.beginPath();
  ctx.arc(100, 100, 70, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Vertical line separator
  ctx.beginPath();
  ctx.moveTo(200, 40);
  ctx.lineTo(200, 160);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // Draw user details (Right side)
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 22px system-ui, sans-serif";
  ctx.fillText(info.name || "John Doe", 225, 68);

  ctx.fillStyle = "#6366f1"; // Indigo 500
  ctx.font = "bold 13px system-ui, sans-serif";
  ctx.fillText(info.title || "Senior Software Engineer", 225, 96);

  ctx.fillStyle = "#94a3b8"; // Slate 400
  ctx.font = "12px system-ui, sans-serif";
  ctx.fillText(`📧  ${info.email || "john.doe@company.com"}`, 225, 130);
  ctx.fillText("🌐  www.profileone-ai.com", 225, 154);

  // Outer border
  ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
  ctx.lineWidth = 2;
  ctx.strokeRect(0, 0, 600, 200);

  return canvas.toDataURL("image/png");
}

// 5. 원형 프로필 (500x500, 투명 배경 PNG)
export async function generateCircleProfile(imageSrc: string): Promise<string> {
  const img = await loadImage(imageSrc);
  const canvas = document.createElement("canvas");
  canvas.width = 500;
  canvas.height = 500;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas context is null");

  // Keep background transparent
  ctx.clearRect(0, 0, 500, 500);

  // Draw circle cropped image
  ctx.save();
  ctx.beginPath();
  ctx.arc(250, 250, 230, 0, Math.PI * 2);
  ctx.clip();

  const ratio = img.width / img.height;
  let dw = 460;
  let dh = 460;
  let dx = 20;
  let dy = 20;
  if (ratio > 1) {
    dw = 460 * ratio;
    dx = 250 - dw / 2;
  } else {
    dh = 460 / ratio;
    dy = 250 - dh / 2 - 10;
  }
  ctx.drawImage(img, dx, dy, dw, dh);
  ctx.restore();

  // Circle thin white border
  ctx.beginPath();
  ctx.arc(250, 250, 230, 0, Math.PI * 2);
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 4;
  ctx.stroke();

  return canvas.toDataURL("image/png");
}

// 6. 배경 제거 PNG (크로마키 기법 - 슬라이더로 조절 가능)
export async function generateBgRemovedPng(imageSrc: string, tolerance: number): Promise<string> {
  const img = await loadImage(imageSrc);
  const canvas = document.createElement("canvas");
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas context is null");

  ctx.drawImage(img, 0, 0);

  const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imgData.data;

  // Use the average of the 4 corners as the background color reference
  const corners = [
    { x: 0, y: 0 },
    { x: canvas.width - 1, y: 0 },
    { x: 0, y: canvas.height - 1 },
    { x: canvas.width - 1, y: canvas.height - 1 }
  ];

  let rAvg = 0, gAvg = 0, bAvg = 0;
  corners.forEach((c) => {
    const idx = (c.y * canvas.width + c.x) * 4;
    rAvg += data[idx];
    gAvg += data[idx + 1];
    bAvg += data[idx + 2];
  });
  rAvg /= 4;
  gAvg /= 4;
  bAvg /= 4;

  // Chroma key logic: calculate distance in RGB color space
  // tolerance comes as 0-100 value
  const thresholdSq = (tolerance * 1.5) * (tolerance * 1.5);

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    const dSq = (r - rAvg) * (r - rAvg) + (g - gAvg) * (g - gAvg) + (b - bAvg) * (b - bAvg);

    if (dSq < thresholdSq) {
      // Background pixel -> make it transparent
      data[i + 3] = 0;
    }
  }

  ctx.putImageData(imgData, 0, 0);
  return canvas.toDataURL("image/png");
}

// 7. 10개 SNS 크기 자동 변환
export interface SnsSizeDef {
  id: string;
  name: string;
  width: number;
  height: number;
}

export const SNS_SIZES: SnsSizeDef[] = [
  { id: "insta_profile", name: "Instagram Profile", width: 320, height: 320 },
  { id: "insta_story", name: "Instagram Story", width: 1080, height: 1920 },
  { id: "fb_profile", name: "Facebook Profile", width: 170, height: 170 },
  { id: "fb_cover", name: "Facebook Cover", width: 820, height: 312 },
  { id: "yt_profile", name: "YouTube Profile", width: 800, height: 800 },
  { id: "x_profile", name: "X (Twitter) Profile", width: 400, height: 400 },
  { id: "x_header", name: "X (Twitter) Header", width: 1500, height: 500 },
  { id: "teams_profile", name: "Teams Profile", width: 300, height: 300 },
  { id: "whatsapp_profile", name: "WhatsApp Profile", width: 500, height: 500 },
  { id: "tiktok_profile", name: "TikTok Profile", width: 200, height: 200 }
];

export async function resizeImageToSns(imageSrc: string, size: SnsSizeDef): Promise<string> {
  const img = await loadImage(imageSrc);
  const canvas = document.createElement("canvas");
  canvas.width = size.width;
  canvas.height = size.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas context is null");

  // Solid background default (usually white)
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, size.width, size.height);

  const targetRatio = size.width / size.height;
  const imgRatio = img.width / img.height;

  let sx = 0, sy = 0, sw = img.width, sh = img.height;
  if (imgRatio > targetRatio) {
    // Crop horizontally
    sw = img.height * targetRatio;
    sx = (img.width - sw) / 2;
  } else {
    // Crop vertically
    sh = img.width / targetRatio;
    sy = (img.height - sh) / 5; // bias slightly upward
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, size.width, size.height);

  return canvas.toDataURL("image/png");
}
