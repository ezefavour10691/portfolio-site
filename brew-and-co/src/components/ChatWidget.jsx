import { formatMessage } from '../utils/formatMessage';
import { useState } from 'react'
import axios from 'axios'

function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hi there! Welcome to Brew & Co. ☕ How can I help you today?'
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const sendMessage = async () => {
    if (!input.trim()) return

    const userMessage = { role: 'user', content: input }
    const updatedMessages = [...messages, userMessage]
    setMessages(updatedMessages)
    setInput('')
    setLoading(true)

    try {
      const response = await axios.post('/api/chat', {
        messages: updatedMessages
      })

      const aiMessage = {
        role: 'assistant',
        content: response.data.reply
      }
      setMessages(prev => [...prev, aiMessage])
    } catch (error) {
      console.log('Error:', error)
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: "Sorry, I'm having trouble right now. Please try again."
      }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-[360px] h-[500px] max-[480px]:inset-0 max-[480px]:w-full max-[480px]:h-full max-[480px]:bottom-0 max-[480px]:right-0 flex flex-col bg-amber-50 rounded-xl shadow-2xl overflow-hidden border border-amber-200">
          {/* Header */}
          <div className="bg-amber-800 text-white py-3 px-4 flex items-center justify-between shadow-md">
            <div>
              <h2 className="text-lg font-bold">☕ Brew & Co. Cafe</h2>
              <p className="text-amber-200 text-xs">Ask me anything!</p>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="text-white text-xl leading-none px-2 hover:text-amber-200"
            >
              ×
            </button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-4">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`mb-4 flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`px-4 py-3 rounded-2xl max-w-[80%] text-sm shadow
                    ${msg.role === 'user'
                      ? 'bg-amber-700 text-white rounded-br-none'
                      : 'bg-white text-gray-800 rounded-bl-none'
                    }`}
                >
                  {msg.role === 'user'
                    ? msg.content
                    : <ul className="list-disc space-y-1">{formatMessage(msg.content)}</ul>
                  }
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start mb-4">
                <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-none shadow text-sm text-gray-500">
                  Brewing a response... ☕
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="border-t border-amber-200 bg-white p-4">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Ask about our menu, hours, location..."
                className="flex-1 border border-amber-300 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-amber-500"
              />
              <button
                onClick={sendMessage}
                disabled={loading}
                className="bg-amber-700 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-amber-800 disabled:opacity-50"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen(prev => !prev)}
        aria-label={open ? 'Close chat' : 'Open chat'}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-amber-800 text-white shadow-lg flex items-center justify-center hover:bg-amber-900"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
          <path d="M12 3C6.48 3 2 6.94 2 11.8c0 2.5 1.19 4.76 3.11 6.37-.13 1.2-.53 2.28-1.16 3.21a.5.5 0 0 0 .57.75c1.77-.5 3.2-1.28 4.24-2.03.99.27 2.05.42 3.24.42 5.52 0 10-3.94 10-8.8S17.52 3 12 3z" />
        </svg>
      </button>
    </>
  )
}

export default ChatWidget
