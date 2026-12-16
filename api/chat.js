export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { message } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    const host = 'generativelanguage.' + 'googleapis.com';
    const path = '/v1beta/models/gemini-2.5-flash:generateContent?key=';
    const endpoint = 'https://' + host + path + apiKey;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: message }] }]
      })
    });

    const data = await response.json();
    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || 'Maaf, tidak ada respons.';
    res.status(200).json({ reply });
  } catch (error) {
    res.status(500).json({ error: 'Gagal menghubungi Gemini' });
  }
}
