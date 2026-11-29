export type PageSizeChoice = 'A4' | 'LETTER' | 'FIT';
export type OrientationChoice = 'portrait' | 'landscape';

export const PAGE_DIMS_PT: Record<'A4' | 'LETTER', [number, number]> = {
  A4: [595.28, 841.89],
  LETTER: [612, 792]
};

export function computeImagePlacement(
  imgWidth: number,
  imgHeight: number,
  sizeChoice: PageSizeChoice,
  orientation: OrientationChoice,
  marginPt: number
): { pageW: number; pageH: number; drawW: number; drawH: number; x: number; y: number } {
  if (sizeChoice === 'FIT') {
    const pageW = imgWidth + marginPt * 2;
    const pageH = imgHeight + marginPt * 2;
    return { pageW, pageH, drawW: imgWidth, drawH: imgHeight, x: marginPt, y: marginPt };
  }

  const [baseW, baseH] = PAGE_DIMS_PT[sizeChoice];
  const pageW = orientation === 'portrait' ? baseW : baseH;
  const pageH = orientation === 'portrait' ? baseH : baseW;
  const availW = Math.max(10, pageW - marginPt * 2);
  const availH = Math.max(10, pageH - marginPt * 2);
  const scale = Math.min(availW / imgWidth, availH / imgHeight);
  const drawW = imgWidth * scale;
  const drawH = imgHeight * scale;
  const x = (pageW - drawW) / 2;
  const y = (pageH - drawH) / 2;
  return { pageW, pageH, drawW, drawH, x, y };
}
