import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MessageCircle, X, Send, Bot, User, Loader2,
  ShoppingBag, RefreshCw, Minimize2
} from 'lucide-react'
import { Button } from '../ui/button'
import { chatApi } from '../../services/api'
import { useAuth } from '../../context/AuthContext'

const WELCOME = {
  role: 'assistant',
  content: `👋 Hi! I'm the **Smart Shop Hub** AI Assistant.

I can help you with:
• 🛍️ Order status & tracking
• 💰 Payment methods
• 🔄 Return & refund policy
• 📦 Delivery information
• 🔍 Finding products

How can I help you today?`,
}

const QUICK_PROMPTS = [
  'What payment methods do you accept?',
  'What is the return policy?',
  'How do I track my order?',
  'How long does delivery take?',
]

function MarkdownText({ text }) {
  const html = text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/\n/g, '<br/>')
    .replace(/•/g, '&bull;')
  return <span dangerouslySetInnerHTML={{ __html: html }} />
}

export default function ChatBot() {
  const { user } = useAuth()
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([WELCOME])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [unread, setUnread] = useState(0)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (open) {
      setUnread(0)
      setTimeout(() => inputRef.current?.focus(), 150)
    }
  }, [open])

  useEffect(() => {
    if (open) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, open])

  const sendMessage = async (text) => {
    const msg = (text || input).trim()
    if (!msg || loading) return

    const userMsg = { role: 'user', content: msg }
    const newMessages = [...messages, userMsg]
    setMessages(newMessages)
    setInput('')
    setLoading(true)

    try {
      // Build history (exclude welcome message)
      const history = newMessages.slice(1, -1) // skip welcome, skip last user msg
      const res = await chatApi.send(msg, history)
      const reply = res.data.data.reply

      setMessages((prev) => [...prev, { role: 'assistant', content: reply }])
      if (!open) setUnread((n) => n + 1)
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: '⚠️ Sorry, I\'m having trouble connecting. Please try again in a moment.' },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const reset = () => {
    setMessages([WELCOME])
    setInput('')
  }

  return (
    <>
      {/* Floating toggle button */}
      <motion.button
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-gradient-to-br from-primary-dark to-cyan shadow-glow flex items-center justify-center hover:shadow-glow-lg transition-all duration-300 group"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Open AI assistant"
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
              <X className="h-6 w-6 text-white" />
            </motion.div>
          ) : (
            <motion.div key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
              <MessageCircle className="h-6 w-6 text-white" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Unread badge */}
        {!open && unread > 0 && (
          <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center font-bold">
            {unread}
          </span>
        )}

        {/* Pulse ring */}
        {!open && (
          <span className="absolute inset-0 rounded-full bg-primary/30 animate-ping pointer-events-none" />
        )}
      </motion.button>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-1.5rem)] flex flex-col rounded-2xl overflow-hidden shadow-[0_8px_60px_rgba(0,0,0,0.6)] border border-primary/20"
            style={{ height: '520px' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-primary-dark to-cyan shrink-0">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-white/15 flex items-center justify-center">
                  <Bot className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-white text-sm">Smart Shop Assistant</p>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-white/70 text-xs">Online · Powered by Gemini AI</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={reset}
                  className="h-7 w-7 rounded-lg hover:bg-white/15 flex items-center justify-center text-white/70 hover:text-white transition-colors"
                  title="New conversation"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => setOpen(false)}
                  className="h-7 w-7 rounded-lg hover:bg-white/15 flex items-center justify-center text-white/70 hover:text-white transition-colors"
                >
                  <Minimize2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3 bg-bg-surface">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                >
                  {/* Avatar */}
                  <div className={`h-7 w-7 rounded-full shrink-0 flex items-center justify-center mt-0.5 ${
                    msg.role === 'user'
                      ? 'bg-primary/20 border border-primary/30'
                      : 'bg-gradient-to-br from-primary-dark to-cyan'
                  }`}>
                    {msg.role === 'user'
                      ? <User className="h-3.5 w-3.5 text-primary" />
                      : <Bot className="h-3.5 w-3.5 text-white" />
                    }
                  </div>

                  {/* Bubble */}
                  <div className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-primary-dark text-white rounded-tr-sm'
                      : 'bg-bg-elevated border border-border text-text-primary rounded-tl-sm'
                  }`}>
                    <MarkdownText text={msg.content} />
                  </div>
                </motion.div>
              ))}

              {/* Typing indicator */}
              {loading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex gap-2"
                >
                  <div className="h-7 w-7 rounded-full bg-gradient-to-br from-primary-dark to-cyan flex items-center justify-center shrink-0">
                    <Bot className="h-3.5 w-3.5 text-white" />
                  </div>
                  <div className="bg-bg-elevated border border-border rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1">
                    {[0, 1, 2].map((dot) => (
                      <motion.span
                        key={dot}
                        className="h-1.5 w-1.5 rounded-full bg-text-muted"
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, delay: dot * 0.15, repeat: Infinity }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick prompts — only show when only welcome message is visible */}
            {messages.length === 1 && !loading && (
              <div className="px-3 py-2 bg-bg-surface border-t border-border shrink-0">
                <p className="text-xs text-text-muted mb-2">Quick questions:</p>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_PROMPTS.map((q) => (
                    <button
                      key={q}
                      onClick={() => sendMessage(q)}
                      className="text-xs px-2.5 py-1 rounded-full border border-primary/30 text-primary hover:bg-primary/10 transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input bar */}
            <div className="px-3 py-3 bg-bg-surface border-t border-border shrink-0">
              {user && (
                <div className="flex items-center gap-1.5 mb-2">
                  <ShoppingBag className="h-3 w-3 text-primary" />
                  <span className="text-xs text-text-muted">Logged in as <span className="text-primary">{user.full_name?.split(' ')[0]}</span> — I can see your orders</span>
                </div>
              )}
              <div className="flex items-end gap-2">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKey}
                  placeholder="Type a message..."
                  rows={1}
                  className="flex-1 bg-bg-elevated border border-border text-text-primary text-sm rounded-xl px-3 py-2.5 outline-none resize-none placeholder:text-text-muted transition-all duration-200 focus:border-primary/50 focus:shadow-[0_0_0_3px_rgba(59,130,246,0.1)] max-h-28 overflow-y-auto"
                  style={{ lineHeight: '1.4' }}
                  disabled={loading}
                />
                <Button
                  size="icon"
                  onClick={() => sendMessage()}
                  disabled={loading || !input.trim()}
                  className="h-10 w-10 rounded-xl bg-primary-dark hover:bg-primary shrink-0 disabled:opacity-40"
                >
                  {loading
                    ? <Loader2 className="h-4 w-4 text-white animate-spin" />
                    : <Send className="h-4 w-4 text-white" />
                  }
                </Button>
              </div>
              <p className="text-center text-xs text-text-muted mt-2 opacity-60">
                Powered by Google Gemini AI
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
