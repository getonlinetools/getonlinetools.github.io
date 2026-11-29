export interface EmailSigInput {
  fullName: string;
  role: string;
  company: string;
  email: string;
  phone: string;
  website: string;
  accentColor: string;
}

function esc(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildEmailSignatureHtml(data: EmailSigInput): string {
  const accent = /^#[0-9a-fA-F]{6}$/.test(data.accentColor) ? data.accentColor : '#171412';
  const name = esc(data.fullName.trim() || 'Your Name');
  const roleLine = [data.role.trim(), data.company.trim()].filter(Boolean).map(esc).join(' · ');
  const email = esc(data.email.trim());
  const phone = esc(data.phone.trim());
  const website = esc(data.website.trim());

  return `<table cellpadding="0" cellspacing="0" border="0" style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.45;color:#171412;border-left:4px solid ${accent};padding-left:12px;">
  <tr><td style="font-weight:700;font-size:16px;">${name}</td></tr>
  ${roleLine ? `<tr><td style="color:#5C554D;">${roleLine}</td></tr>` : ''}
  ${email ? `<tr><td><a href="mailto:${email}" style="color:#171412;text-decoration:underline;">${email}</a></td></tr>` : ''}
  ${phone ? `<tr><td>${phone}</td></tr>` : ''}
  ${website ? `<tr><td><a href="${website}" style="color:#171412;text-decoration:underline;">${website}</a></td></tr>` : ''}
</table>`;
}
