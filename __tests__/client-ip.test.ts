import { describe, expect, it } from 'vitest';
import { detectPlatform, platformClientIp } from '@/lib/net/client-ip';
import { clientKey } from '@/lib/mcp/http-guard';

function req(headers: Record<string, string>, ip?: string): Request {
  const r = new Request('https://quiver.example.com/api/mcp', { headers });
  if (ip) Object.defineProperty(r, 'ip', { value: ip });
  return r;
}

const SPOOFED = {
  'x-forwarded-for': '6.6.6.6',
  'x-real-ip': '6.6.6.6',
  'x-nf-client-connection-ip': '6.6.6.6',
};

describe('detectPlatform', () => {
  it('names each supported host from the variables it sets at runtime', () => {
    expect(detectPlatform({ VERCEL: '1' })).toBe('vercel');
    expect(detectPlatform({ SITE_ID: 'abc', URL: 'https://x.netlify.app' })).toBe('netlify');
    expect(detectPlatform({ NETLIFY: 'true' })).toBe('netlify');
    expect(detectPlatform({ RAILWAY_ENVIRONMENT_ID: 'env_1' })).toBe('railway');
  });

  it('answers null on any other host (Docker, a VPS, local dev)', () => {
    expect(detectPlatform({})).toBeNull();
    expect(detectPlatform({ NETLIFY: 'false' })).toBeNull();
  });
});

describe('platformClientIp', () => {
  it('reads Netlify\'s connection header on Netlify', () => {
    const r = req({ 'x-nf-client-connection-ip': '203.0.113.7', 'x-forwarded-for': '6.6.6.6' });
    expect(platformClientIp(r, { SITE_ID: 'abc' })).toBe('203.0.113.7');
  });

  it('reads X-Real-IP on Railway', () => {
    expect(platformClientIp(req({ 'x-real-ip': '198.51.100.4' }), { RAILWAY_ENVIRONMENT_ID: 'e' })).toBe('198.51.100.4');
  });

  it('prefers request.ip on Vercel, then X-Real-IP', () => {
    expect(platformClientIp(req({ 'x-real-ip': '6.6.6.6' }, '192.0.2.1'), { VERCEL: '1' })).toBe('192.0.2.1');
    expect(platformClientIp(req({ 'x-real-ip': '192.0.2.2' }), { VERCEL: '1' })).toBe('192.0.2.2');
  });

  it('never trusts a platform header off that platform, where a caller could forge it', () => {
    expect(platformClientIp(req(SPOOFED), {})).toBeNull();
    // On Railway, Netlify's header is just a header the caller sent.
    expect(platformClientIp(req({ 'x-nf-client-connection-ip': '6.6.6.6' }), { RAILWAY_ENVIRONMENT_ID: 'e' })).toBeNull();
  });

  it('answers null when the platform header is missing or blank', () => {
    expect(platformClientIp(req({}), { SITE_ID: 'abc' })).toBeNull();
    expect(platformClientIp(req({ 'x-real-ip': '  ' }), { RAILWAY_ENVIRONMENT_ID: 'e' })).toBeNull();
  });
});

describe('clientKey (MCP failed-auth throttle)', () => {
  it('keys on the platform address on Netlify and Railway', () => {
    expect(clientKey(req({ 'x-nf-client-connection-ip': '203.0.113.7' }), { SITE_ID: 'abc' })).toBe('203.0.113.7');
    expect(clientKey(req({ 'x-real-ip': '198.51.100.4' }), { RAILWAY_ENVIRONMENT_ID: 'e' })).toBe('198.51.100.4');
  });

  it('still ignores forgeable headers on an unknown host without MCP_TRUST_PROXY_HEADERS', () => {
    expect(clientKey(req(SPOOFED), {})).toBeNull();
  });
});
