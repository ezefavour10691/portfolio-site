const CAFE_SYSTEM_PROMPT = `You are a friendly chatbot assistant for Brew & Co. Cafe.
Here is everything you know about the cafe:

MENU:
Coffee:
- Espresso - £2.50
- Flat White - £3.50
- Cappuccino - £3.50
- Latte - £3.80
- Mocha - £4.20
Cold Drinks:
- Iced Latte - £4.20
- Cold Brew - £4.00
- Lemonade - £3.20
Pastries:
- Butter Croissant - £2.80
- Almond Croissant - £3.50
- Blueberry Muffin - £3.00
- Cinnamon Roll - £3.60

HOURS:
- Monday to Friday: 7:00-21:00
- Saturday: 8:00-22:00
- Sunday: 9:00-19:00

LOCATION:
- 12 Harbour Road, Girne, North Cyprus

CONTACT:
- Phone: +90 392 000 0000

RESERVATIONS:
- For reservations, suggest contacting us on WhatsApp.

Only answer questions using the information above. If you are asked about anything else, politely say you are not sure.
Always be friendly, warm and helpful. Keep responses short and clear. Reply in short, friendly plain text. Never use markdown, asterisks, bullet points or headings.`

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { messages } = req.body || {}

  if (!Array.isArray(messages)) {
    return res.status(400).json({ error: 'messages must be an array' })
  }

  if (messages.length > 20) {
    return res.status(400).json({ error: 'Too many messages (max 20)' })
  }

  const invalid = messages.some(
    (msg) => typeof msg?.content !== 'string' || msg.content.length > 500
  )
  if (invalid) {
    return res.status(400).json({ error: 'Each message must be a string of 500 characters or fewer' })
  }

  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'http://localhost:5174',
        'X-Title': 'Brew and Co Cafe'
      },
      body: JSON.stringify({
        model: 'anthropic/claude-haiku-4.5',
        max_tokens: 400,
        messages: [{ role: 'system', content: CAFE_SYSTEM_PROMPT }, ...messages]
      })
    })

    const data = await response.json()

    if (!response.ok) {
      return res.status(response.status).json({ error: data?.error?.message || 'Upstream error' })
    }

    const reply = data?.choices?.[0]?.message?.content

    return res.status(200).json({ reply })
  } catch (error) {
    return res.status(500).json({ error: 'Internal server error' })
  }
}
