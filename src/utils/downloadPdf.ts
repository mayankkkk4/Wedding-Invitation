import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

/**
 * Exports a direct high-quality PDF of an image URL (used when the couple's
 * actual original invitation card image is available) while preserving its
 * exact aspect ratio and colors on an ivory A4 page.
 */
export async function downloadImageAsPdf(
  imageUrl: string,
  fileName: string
): Promise<void> {
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.crossOrigin = 'anonymous';
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error('Could not load invitation card image.'));
    el.src = imageUrl;
  });

  const canvas = document.createElement('canvas');
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas context unavailable');
  ctx.drawImage(img, 0, 0);

  const imgData = canvas.toDataURL('image/jpeg', 0.95);
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();

  pdf.setFillColor(247, 243, 234);
  pdf.rect(0, 0, pageWidth, pageHeight, 'F');

  const margin = 6;
  const maxWidth = pageWidth - margin * 2;
  const maxHeight = pageHeight - margin * 2;

  const aspectRatio = img.naturalWidth / img.naturalHeight;
  let renderWidth = maxWidth;
  let renderHeight = renderWidth / aspectRatio;

  if (renderHeight > maxHeight) {
    renderHeight = maxHeight;
    renderWidth = renderHeight * aspectRatio;
  }

  const x = (pageWidth - renderWidth) / 2;
  const y = (pageHeight - renderHeight) / 2;

  pdf.addImage(imgData, 'JPEG', x, y, renderWidth, renderHeight, undefined, 'FAST');
  pdf.save(fileName);
}

/**
 * Fallback DOM-to-PDF export (kept intact for configurability if no card image
 * file is supplied).
 */
export async function downloadInvitationPdf(
  element: HTMLElement,
  fileName: string
): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const canvas = await html2canvas(element, {
    scale: 2.2,
    useCORS: true,
    allowTaint: false,
    backgroundColor: '#FDFBF6',
    logging: false,
    onclone: (clonedDoc) => {
      const target = clonedDoc.querySelector('[data-pdf-card="true"]') as HTMLElement | null;
      if (target) {
        target.style.transform = 'none';
        target.style.opacity = '1';
        target.style.boxShadow = 'none';
      }
    },
  });

  const imgData = canvas.toDataURL('image/jpeg', 0.94);
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();

  pdf.setFillColor(247, 243, 234);
  pdf.rect(0, 0, pageWidth, pageHeight, 'F');

  const margin = 10;
  const maxWidth = pageWidth - margin * 2;
  const maxHeight = pageHeight - margin * 2;

  const aspectRatio = canvas.width / canvas.height;
  let renderWidth = maxWidth;
  let renderHeight = renderWidth / aspectRatio;

  if (renderHeight > maxHeight) {
    renderHeight = maxHeight;
    renderWidth = renderHeight * aspectRatio;
  }

  const x = (pageWidth - renderWidth) / 2;
  const y = (pageHeight - renderHeight) / 2;

  pdf.addImage(imgData, 'JPEG', x, y, renderWidth, renderHeight, undefined, 'FAST');
  pdf.save(fileName);
}
