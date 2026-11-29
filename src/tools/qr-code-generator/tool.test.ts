import { describe, it, expect } from 'vitest';
import { buildWifiPayload, buildVCardPayload } from './tool';

describe('qr-code-generator payload builders', () => {
  it('escapes special characters in WiFi SSID and password', () => {
    const payload = buildWifiPayload('Cafe;Guest', 'pass:123', 'WPA', false);
    expect(payload).toBe('WIFI:T:WPA;S:Cafe\\;Guest;P:pass\\:123;H:false;;');
  });

  it('omits password for open WiFi networks', () => {
    const payload = buildWifiPayload('PublicHotspot', 'ignored', 'nopass', true);
    expect(payload).toBe('WIFI:T:nopass;S:PublicHotspot;P:;H:true;;');
  });

  it('builds a valid vCard 3.0 payload', () => {
    const vcard = buildVCardPayload('Harsha Zoysa', '+94112223333', 'hello@example.com', 'QuickTools');
    expect(vcard).toContain('BEGIN:VCARD');
    expect(vcard).toContain('FN:Harsha Zoysa');
    expect(vcard).toContain('ORG:QuickTools');
    expect(vcard).toContain('END:VCARD');
  });
});
