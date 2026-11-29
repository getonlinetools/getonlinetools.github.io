export const MAX_PDF_BYTES = 25 * 1024 * 1024;

export function validatePdfHeader(bytes: Uint8Array, sizeBytes: number): { ok: true } | { ok: false; error: string } {
  if (sizeBytes > MAX_PDF_BYTES) {
    return { ok: false, error: 'File exceeds the 25 MB browser limit. Split the PDF first or pick a smaller file.' };
  }
  if (bytes.length < 5) {
    return { ok: false, error: 'This file is too small to be a valid PDF.' };
  }
  const header = String.fromCharCode(bytes[0], bytes[1], bytes[2], bytes[3], bytes[4]);
  if (header !== '%PDF-') {
    return { ok: false, error: 'File does not start with a %PDF- header. Choose a valid PDF document.' };
  }
  return { ok: true };
}

export function formatSavingsPercent(beforeBytes: number, afterBytes: number): number {
  if (beforeBytes <= 0) return 0;
  return Number((((beforeBytes - afterBytes) / beforeBytes) * 100).toFixed(1));
}
