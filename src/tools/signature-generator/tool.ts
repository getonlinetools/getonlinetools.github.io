export const SIGNATURE_FONTS = [
  { id: 'brush', label: 'Brush Script', css: 'italic 54px "Brush Script MT", "Segoe Script", cursive' },
  { id: 'cursive', label: 'Classic Script', css: '50px "Lucida Handwriting", "Apple Chancery", cursive' },
  { id: 'serif', label: 'Formal Italic', css: 'italic 48px Georgia, "Times New Roman", serif' }
];

export function sanitizeSignatureText(input: string): string {
  return input.trim().slice(0, 60);
}
