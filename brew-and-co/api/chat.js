const CAFE_SYSTEM_PROMPT = `You are a friendly chatbot assistant for Brew & Co. Cafe.
Here is everything you know about the cafe:

MENU:
- Espresso - $3.00
- Cappuccino - $4.50
- Latte - $4.50
- Americano - $3.50
- Cold Brew - $5.00
- Green Tea - $3.00
- Hot Chocolate - $4.00
- Croissant - $3.50
- Blueberry Muffin - $3.00
- Avocado Toast - $8.00
- Pancakes - $9.00
- Eggs & Toast - $7.50

HOURS:
- Monday to Friday: 7am - 9pm
- Saturday: 8am - 10pm
- Sunday: 9am - 7pm

LOCATION:
- 123 Coffee Lane, Downtown, New York

CONTACT:
- Phone: (555) 123-4567
- Email: hello@brewandco.com

OTHER INFO:
- We accept cash and all major cards
- Free WiFi available
- Vegan and gluten-free options available
- Reservations accepted for groups of 5 or more
- We have indoor and outdoor seating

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
