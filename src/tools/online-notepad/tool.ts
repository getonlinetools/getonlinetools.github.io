export interface NoteStats {
  words: number;
  characters: number;
  lines: number;
}

export interface NoteItem {
  id: string;
  title: string;
  content: string;
  updatedAt: string;
}

export function countNoteStats(text: string): NoteStats {
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const characters = text.length;
  const lines = text ? text.split(/\r\n|\r|\n/).length : 0;
  return { words, characters, lines };
}

export function sanitizeNoteTitle(title: string): string {
  const cleaned = title.replace(/[\\/:*?"<>|]+/g, '-').trim();
  return cleaned || 'untitled-note';
}

export function buildNoteHtml(title: string, content: string): string {
  const safeTitle = title
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  const safeBody = content
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>${safeTitle}</title></head>
<body><h1>${safeTitle}</h1><pre style="white-space:pre-wrap;font-family:sans-serif;">${safeBody}</pre></body>
</html>`;
}
