import { DeviceCategory } from '../types';

export function detectAnonymousDevice(): {
  deviceType: DeviceCategory;
  deviceDetail: string;
} {
  if (typeof navigator === 'undefined') {
    return { deviceType: 'Desktop', deviceDetail: 'Web Browser' };
  }

  const ua = navigator.userAgent || '';
  const width = typeof window !== 'undefined' ? window.innerWidth : 1280;

  const isTablet =
    /iPad|Tablet|PlayBook|Silk/i.test(ua) ||
    (/Android/i.test(ua) && !/Mobile/i.test(ua)) ||
    (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1) ||
    (width >= 640 && width < 1024 && navigator.maxTouchPoints > 0);

  const isMobile =
    !isTablet &&
    (/Mobi|Android.*Mobile|iPhone|iPod|Windows Phone|BlackBerry|Opera Mini/i.test(ua) ||
      width < 640);

  const deviceType: DeviceCategory = isTablet ? 'Tablet' : isMobile ? 'Mobile' : 'Desktop';

  let os = 'OS Lainnya';
  if (/Windows NT/i.test(ua)) os = 'Windows';
  else if (/iPhone|iPad|iPod/i.test(ua)) os = 'iOS / iPadOS';
  else if (/Mac OS X|Macintosh/i.test(ua)) os = navigator.maxTouchPoints > 1 ? 'iPadOS' : 'macOS';
  else if (/Android/i.test(ua)) os = 'Android';
  else if (/CrOS/i.test(ua)) os = 'ChromeOS';
  else if (/Linux/i.test(ua)) os = 'Linux';

  let browser = 'Browser';
  if (/Edg\//i.test(ua)) browser = 'Edge';
  else if (/OPR\/|Opera/i.test(ua)) browser = 'Opera';
  else if (/SamsungBrowser/i.test(ua)) browser = 'Samsung Internet';
  else if (/Firefox|FxiOS/i.test(ua)) browser = 'Firefox';
  else if (/Chrome|CriOS/i.test(ua)) browser = 'Chrome';
  else if (/Safari/i.test(ua)) browser = 'Safari';

  return {
    deviceType,
    deviceDetail: `${os} • ${browser}`,
  };
}

export function getAnonymousSessionId(): string {
  const key = 'oasen_anon_session_id';
  try {
    const existing = window.sessionStorage.getItem(key);
    if (existing) return existing;
    const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
    const id = `SES-${rand}`;
    window.sessionStorage.setItem(key, id);
    return id;
  } catch {
    return 'SES-ANON';
  }
}

export function buildPubMedSearchUrl(title: string): string {
  const clean = title.trim().replace(/["“”'‘’`]/g, '').replace(/\s+/g, ' ');
  const encoded = encodeURIComponent(clean).replace(/%20/g, '+');
  return `https://pubmed.ncbi.nlm.nih.gov/?term=${encoded}`;
}

export function buildScholarSearchUrl(title: string): string {
  const clean = title.trim().replace(/["“”'‘’`]/g, '').replace(/\s+/g, ' ');
  const encoded = encodeURIComponent(clean).replace(/%20/g, '+');
  return `https://scholar.google.com/scholar?q=${encoded}`;
}

export function formatIndonesianDateTime(iso: string, withSeconds = false): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    ...(withSeconds ? { second: '2-digit' } : {}),
  });
}
