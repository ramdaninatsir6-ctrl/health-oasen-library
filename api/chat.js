export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: 'GEMINI_API_KEY belum diatur di Vercel.' });
    }

    const { payload } = req.body;
    const models = [
      'gemini-2.5-flash',
      'gemini-3.5-flash-lite',
      'gemini-3.5-flash',
      'gemini-flash-lite-latest'
    ];

    let lastError = 'Gagal menghubungi Gemini.';

    for (const model of models) {
      const host = 'generativelanguage.' + 'googleapis.com';
      const url = 'https://' + host + '/v1beta/models/' + model + ':generateContent?key=' + encodeURIComponent(apiKey);

      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        const data = await response.json();
        return res.status(200).json(data);
      }

      const errText = await response.text().catch(() => '');
      lastError = 'HTTP ' + response.status + ': ' + errText.slice(0, 200);
      if (![400, 403, 404, 429, 500, 503].includes(response.status)) {
        break;
      }
    }

    return res.status(502).json({ error: lastError });
  } catch (error) {
    return res.status(500).json({ error: 'Terjadi kesalahan pada server Vercel.' });
  }
}
