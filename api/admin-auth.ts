import {
  buildClearSessionCookieHeader,
  buildSessionCookieHeader,
  createAdminSessionToken,
  readJsonBody,
  safeEqualString,
  sendJson,
  type VercelReq,
  type VercelRes,
  verifyAdminSession,
} from './_lib/auth.js';

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default async function handler(req: VercelReq, res: VercelRes): Promise<void> {
  const method = (req.method ?? 'GET').toUpperCase();

  // GET: cek status sesi Admin saat ini
  if (method === 'GET') {
    const authenticated = verifyAdminSession(req);
    sendJson(res, 200, { authenticated });
    return;
  }

  // DELETE: logout & hapus cookie sesi Admin
  if (method === 'DELETE') {
    res.setHeader('Set-Cookie', buildClearSessionCookieHeader(req));
    sendJson(res, 200, { authenticated: false });
    return;
  }

  // POST: verifikasi kode sandi Admin terhadap env server ADMIN_SECRET_CODE
  if (method === 'POST') {
    const expectedCode = process.env.ADMIN_SECRET_CODE;
    if (!expectedCode || !expectedCode.trim()) {
      sendJson(res, 500, {
        authenticated: false,
        error: 'Konfigurasi server ADMIN_SECRET_CODE belum diatur.',
      });
      return;
    }

    const body = await readJsonBody<{ code?: unknown }>(req);
    const providedCode = typeof body?.code === 'string' ? body.code : '';

    if (!providedCode) {
      sendJson(res, 400, {
        authenticated: false,
        error: 'Kode akses wajib diisi.',
      });
      return;
    }

    const isMatch = safeEqualString(providedCode, expectedCode);
    if (!isMatch) {
      // Jeda singkat untuk memperlambat tebakan brute-force
      await delay(400);
      sendJson(res, 401, {
        authenticated: false,
        error: 'Kode akses salah. Akses ini dikunci khusus bagi pengelola resmi.',
      });
      return;
    }

    const token = createAdminSessionToken();
    if (!token) {
      sendJson(res, 500, {
        authenticated: false,
        error: 'Gagal membuat sesi Admin. Periksa konfigurasi environment server.',
      });
      return;
    }

    res.setHeader('Set-Cookie', buildSessionCookieHeader(token, req));
    sendJson(res, 200, { authenticated: true });
    return;
  }

  res.setHeader('Allow', 'GET, POST, DELETE');
  sendJson(res, 405, { error: 'Metode HTTP tidak diizinkan.' });
}
