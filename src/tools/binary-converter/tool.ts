export type BinaryResult =
  | { ok: true; text: string; binary: string; hex: string }
  | { ok: false; error: string };

export function fromText(text: string): BinaryResult {
  const bytes = new TextEncoder().encode(text);
  const binary = Array.from(bytes).map((b) => b.toString(2).padStart(8, '0')).join(' ');
  const hex = Array.from(bytes).map((b) => b.toString(16).padStart(2, '0').toUpperCase()).join(' ');
  return { ok: true, text, binary, hex };
}

export function fromBinary(binaryInput: string): BinaryResult {
  const tokens = binaryInput.trim().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return { ok: true, text: '', binary: '', hex: '' };

  const bytes = new Uint8Array(tokens.length);
  for (let i = 0; i < tokens.length; i++) {
    if (!/^[01]{1,8}$/.test(tokens[i])) {
      return { ok: false, error: `Invalid binary byte "${tokens[i]}". Use 8-bit groups of 0 and 1 separated by spaces.` };
    }
    bytes[i] = parseInt(tokens[i], 2);
  }
  const text = new TextDecoder().decode(bytes);
  const hex = Array.from(bytes).map((b) => b.toString(16).padStart(2, '0').toUpperCase()).join(' ');
  return { ok: true, text, binary: tokens.map((t) => t.padStart(8, '0')).join(' '), hex };
}

export function fromHex(hexInput: string): BinaryResult {
  const cleaned = hexInput.trim().replace(/\s+/g, '');
  if (!cleaned) return { ok: true, text: '', binary: '', hex: '' };
  if (cleaned.length % 2 !== 0 || !/^[0-9a-fA-F]+$/.test(cleaned)) {
    return { ok: false, error: 'Hex input must have an even number of hexadecimal characters (0-9, A-F).' };
  }
  const bytes = new Uint8Array(cleaned.length / 2);
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(cleaned.slice(i * 2, i * 2 + 2), 16);
  }
  const text = new TextDecoder().decode(bytes);
  const binary = Array.from(bytes).map((b) => b.toString(2).padStart(8, '0')).join(' ');
  const hex = Array.from(bytes).map((b) => b.toString(16).padStart(2, '0').toUpperCase()).join(' ');
  return { ok: true, text, binary, hex };
}
