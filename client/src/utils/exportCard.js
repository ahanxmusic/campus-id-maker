import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';
import { CR80_DIMENSIONS } from './cardDefaults';

function sanitizeFileSlug(name) {
  return (name || 'campus-id-card')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

async function captureElementPng(element) {
  if (!element) {
    throw new Error('Card preview element is not ready for export.');
  }
  return toPng(element, {
    cacheBust: true,
    pixelRatio: 4, // ~300+ DPI crisp CR80 output
    width: CR80_DIMENSIONS.canvasWidth,
    height: CR80_DIMENSIONS.canvasHeight,
    backgroundColor: '#ffffff',
  });
}

function triggerDownload(dataUrl, filename) {
  const link = document.createElement('a');
  link.download = filename;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export async function exportCardAsPng(frontEl, backEl, studentName, side = 'both') {
  const slug = sanitizeFileSlug(studentName);

  if (side === 'front') {
    const frontUrl = await captureElementPng(frontEl);
    triggerDownload(frontUrl, `${slug}-id-front.png`);
    return;
  }

  if (side === 'back') {
    const backUrl = await captureElementPng(backEl);
    triggerDownload(backUrl, `${slug}-id-back.png`);
    return;
  }

  // Combined high-resolution Front & Back sheet PNG
  const [frontUrl, backUrl] = await Promise.all([
    captureElementPng(frontEl),
    captureElementPng(backEl),
  ]);

  const loadImg = (src) =>
    new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });

  const [frontImg, backImg] = await Promise.all([loadImg(frontUrl), loadImg(backUrl)]);

  const pad = 80;
  const gap = 80;
  const canvas = document.createElement('canvas');
  canvas.width = frontImg.width + pad * 2;
  canvas.height = frontImg.height + backImg.height + pad * 2 + gap;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#f1f5f9';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.drawImage(frontImg, pad, pad);
  ctx.drawImage(backImg, pad, pad + frontImg.height + gap);

  triggerDownload(canvas.toDataURL('image/png', 1.0), `${slug}-cr80-id-card.png`);
}

export async function exportCardAsPdf(frontEl, backEl, studentName) {
  const slug = sanitizeFileSlug(studentName);
  const [frontUrl, backUrl] = await Promise.all([
    captureElementPng(frontEl),
    captureElementPng(backEl),
  ]);

  // Exact CR80 standard dimensions: 85.60 x 53.98 mm
  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: [CR80_DIMENSIONS.widthMm, CR80_DIMENSIONS.heightMm],
    compress: true,
  });

  pdf.addImage(
    frontUrl,
    'PNG',
    0,
    0,
    CR80_DIMENSIONS.widthMm,
    CR80_DIMENSIONS.heightMm,
    undefined,
    'FAST'
  );

  pdf.addPage([CR80_DIMENSIONS.widthMm, CR80_DIMENSIONS.heightMm], 'landscape');
  pdf.addImage(
    backUrl,
    'PNG',
    0,
    0,
    CR80_DIMENSIONS.widthMm,
    CR80_DIMENSIONS.heightMm,
    undefined,
    'FAST'
  );

  pdf.save(`${slug}-cr80-id-card.pdf`);
}
