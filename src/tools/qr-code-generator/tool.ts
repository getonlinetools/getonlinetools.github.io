export type QrMode = 'url' | 'text' | 'wifi' | 'vcard';

export function escapeWifiField(val: string): string {
  return val.replace(/([\\;,:"])/g, '\\$1');
}

export function buildWifiPayload(
  ssid: string,
  password: string,
  encryption: 'WPA' | 'WEP' | 'nopass',
  hidden = false
): string {
  const s = escapeWifiField(ssid.trim());
  const p = encryption === 'nopass' ? '' : escapeWifiField(password);
  return `WIFI:T:${encryption};S:${s};P:${p};H:${hidden ? 'true' : 'false'};;`;
}

export function buildVCardPayload(
  fullName: string,
  phone: string,
  email: string,
  org = ''
): string {
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${fullName.trim()}`,
    org.trim() ? `ORG:${org.trim()}` : '',
    phone.trim() ? `TEL:${phone.trim()}` : '',
    email.trim() ? `EMAIL:${email.trim()}` : '',
    'END:VCARD'
  ].filter(Boolean);
  return lines.join('\n');
}
