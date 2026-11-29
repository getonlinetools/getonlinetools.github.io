import { describe, it, expect } from 'vitest';
import { buildEmailSignatureHtml } from './tool';

describe('email-signature-generator logic', () => {
  it('builds escaped table-based HTML signature', () => {
    const html = buildEmailSignatureHtml({
      fullName: 'Harsha Zoysa',
      role: 'Founder',
      company: 'QuickTools',
      email: 'hello@example.com',
      phone: '+1 555 0100',
      website: 'https://quicktools.github.io',
      accentColor: '#FFC93C'
    });
    expect(html).toContain('<table');
    expect(html).toContain('Harsha Zoysa');
    expect(html).toContain('border-left:4px solid #FFC93C');
  });
});
