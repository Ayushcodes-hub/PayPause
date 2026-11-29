import { useEffect, useState, type FormEvent } from 'react'
import {
  Bot, Send, Sparkles, Settings2, Bell, ShieldCheck,
  CircleHelp, Search, ArrowRight, LoaderCircle, LockKeyhole
} from 'lucide-react'
import { api } from '../lib/api'
import { supabase } from '../lib/supabase'
import './WorkspaceUtilityModules.css'

type Message = {
  role: 'assistant' | 'user'
  content: string
}


export function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'I am PayPause Agent. Give me a UPI ID or payment URL and I will execute PayGuard, analyze the result and explain the risks.'
    }
  ])

  const [draft, setDraft] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [trace, setTrace] = useState<any[]>([])
  const [assessment, setAssessment] = useState<any>(null)

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const message = draft.trim()
    if (!message || busy) return

    setDraft('')
    setError('')
    setTrace([])
    setAssessment(null)

    setMessages(current => [
      ...current,
      { role: 'user', content: message }
    ])

    setBusy(true)

    try {
      const result = await api<{
        reply: string
        trace: any[]
        assessment: any
      }>('/api/ai/agent', {
        method: 'POST',
        body: JSON.stringify({ message })
      })

      setMessages(current => [
        ...current,
        { role: 'assistant', content: result.reply }
      ])

      setTrace(result.trace || [])
      setAssessment(result.assessment || null)

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Agent execution failed.'
      )
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="wu-page">

      <div className="wu-heading">
        <div>
          <span className="wu-eyebrow">
            <Sparkles size={14} />
            PAYPAUSE AGENTIC AI
          </span>

          <h2>Your payment safety agent.</h2>

          <p>
            An intelligent agent that detects intent,
            executes tools and explains results.
          </p>
        </div>

        <div className="wu-icon">
          <Bot size={24} />
        </div>
      </div>

      <div className="wu-chat">

        <div className="wu-chat-top">
          <span className="wu-online" />
          <strong>PayPause Agent</strong>
          <small>Agentic financial intelligence</small>
        </div>

        <div className="wu-messages" aria-live="polite">

          {messages.map((message, index) => (
            <div
              className={`wu-message ${message.role}`}
              key={index}
            >
              {message.role === 'assistant' && <Bot size={17} />}
              <p>{message.content}</p>
            </div>
          ))}

          {busy && (
            <div className="wu-message assistant">
              <LoaderCircle className="wu-spin" size={17} />
              <p>Agent is executing tools...</p>
            </div>
          )}

        </div>

        {trace.length > 0 && (
          <div style={{
            margin: '14px 0',
            padding: 16,
            border: '1px solid var(--border, #333)',
            borderRadius: 12
          }}>
            <strong>Agent execution trace</strong>

            {trace.map((step, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  gap: 10,
                  padding: '10px 0'
                }}
              >
                <span>
                  {step.status === 'completed' ? '✓' : '○'}
                </span>

                <div>
                  <strong>{step.name}</strong>
                  <div style={{ fontSize: 13, opacity: 0.7 }}>
                    {step.detail}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {assessment && (
          <div style={{
            margin: '14px 0',
            padding: 16,
            border: '1px solid var(--border, #333)',
            borderRadius: 12
          }}>

            <h3>PayGuard assessment</h3>

            <h2>
              {String(assessment.risk_level).toUpperCase()}
              {' · '}
              {assessment.risk_score}/100
            </h2>

            <strong>Evidence</strong>

            {(assessment.evidence || []).map(
              (item: any, index: number) => (
                <div key={index} style={{ marginTop: 10 }}>
                  <strong>{item.title}</strong>
                  <p>{item.description}</p>
                </div>
              )
            )}

            <strong>Recommendations</strong>

            {(assessment.recommendations || []).map(
              (item: any, index: number) => (
                <p key={index}>
                  {item.action} — {item.reason}
                </p>
              )
            )}

            <small>{assessment.disclaimer}</small>

          </div>
        )}

        {error && (
          <div className="wu-error">{error}</div>
        )}

        <form className="wu-compose" onSubmit={send}>

          <input
            value={draft}
            onChange={event => setDraft(event.target.value)}
            placeholder="Enter UPI ID or payment URL..."
            maxLength={2048}
            disabled={busy}
          />

          <button
            type="submit"
            disabled={busy || !draft.trim()}
          >
            <Send size={17} />
          </button>

        </form>

        <p className="wu-disclaimer">
          Automated screening is not a guarantee.
          Never share your UPI PIN, OTP, CVV or banking password.
        </p>

      </div>
    </section>
  )
}

export function SettingsPanel() {
  const [email, setEmail] = useState('')
  const [notifications, setNotifications] = useState(
    () => localStorage.getItem('paypause-notifications') !== 'off'
  )
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    let active = true
    supabase.auth.getUser().then(({ data, error }) => {
      if (!active) return
      if (error) setStatus(error.message)
      setEmail(data.user?.email || 'No email available')
    })
    return () => { active = false }
  }, [])

  function changeNotifications(value: boolean) {
    setNotifications(value)
    localStorage.setItem('paypause-notifications', value ? 'on' : 'off')
    setStatus('Your notification preference was saved on this device.')
  }

  async function resetPassword() {
    if (!email || email === 'No email available') {
      setStatus('Sign in before requesting a password reset.')
      return
    }
    setBusy(true)
    setStatus('')
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin
      })
      if (error) throw error
      setStatus('Password reset instructions have been sent if the account exists.')
    } catch (err) {
      setStatus(err instanceof Error ? err.message : 'Unable to request a password reset.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="wu-page">
      <div className="wu-heading">
        <div>
          <span className="wu-eyebrow"><Settings2 size={14}/> WORKSPACE PREFERENCES</span>
          <h2>Settings & account.</h2>
          <p>Review your account and manage local workspace preferences.</p>
        </div>
        <div className="wu-icon"><Settings2 size={24}/></div>
      </div>

      <div className="wu-settings-grid">
        <article className="wu-card">
          <div className="wu-card-icon"><ShieldCheck size={20}/></div>
          <h3>Account identity</h3>
          <p>Your signed-in Supabase account.</p>
          <div className="wu-account">{email || 'Loading account...'}</div>
          <button className="wu-secondary" type="button" onClick={resetPassword} disabled={busy}>
            <LockKeyhole size={16}/>
            {busy ? 'Sending...' : 'Send password reset email'}
          </button>
        </article>

        <article className="wu-card">
          <div className="wu-card-icon"><Bell size={20}/></div>
          <h3>Notifications</h3>
          <p>Save your notification preference on this device.</p>
          <label className="wu-toggle">
            <input
              type="checkbox"
              checked={notifications}
              onChange={event => changeNotifications(event.target.checked)}
            />
            <span>{notifications ? 'Notifications preference enabled' : 'Notifications preference disabled'}</span>
          </label>
          <small className="wu-muted">This preference does not enable browser push notifications.</small>
        </article>

        <article className="wu-card wu-security-card">
          <ShieldCheck size={22}/>
          <div>
            <h3>Financial data safety</h3>
            <p>PayPause should never require your UPI PIN, OTP, CVV or banking password. Do not enter these into notes, AI prompts or incident descriptions.</p>
          </div>
        </article>
      </div>

      {status && <div className="wu-status" role="status">{status}</div>}
    </section>
  )
}

export function HelpCenter() {
  const [open, setOpen] = useState<number | null>(0)
  const faqs = [
    ['How do I record a payment?', 'Open Payments, choose New payment, enter the transaction details and save. A manually entered record is not the same as a bank-verified transaction.'],
    ['Can PayPause move money or cancel subscriptions?', 'No. PayPause records and helps you understand financial activity. It does not access your bank account to move funds or cancel third-party subscriptions.'],
    ['What should I do about a failed payment?', 'Check your bank or payment-provider statement first. Record the incident in Recovery and retain genuine transaction references and evidence. Never share your PIN or OTP.'],
    ['Why is the AI assistant unavailable?', 'The backend needs a valid Groq API key and model configured, plus a working deployed API URL.'],
    ['Why can’t I analyse a bill?', 'Sign in, select a supported PDF or image file and verify that the backend URL and Supabase configuration are correct.']
  ]

  return (
    <section className="wu-page">
      <div className="wu-heading">
        <div>
          <span className="wu-eyebrow"><CircleHelp size={14}/> SUPPORT CENTRE</span>
          <h2>How can we help?</h2>
          <p>Answers to common questions about your PayPause workspace.</p>
        </div>
        <div className="wu-icon"><CircleHelp size={24}/></div>
      </div>

      <div className="wu-card wu-faq">
        {faqs.map(([question, answer], index) => (
          <div className="wu-faq-item" key={question}>
            <button type="button" onClick={() => setOpen(open === index ? null : index)}>
              <strong>{question}</strong>
              <ArrowRight size={17} className={open === index ? 'wu-rotated' : ''}/>
            </button>
            {open === index && <p>{answer}</p>}
          </div>
        ))}
      </div>

      <div className="wu-card wu-support">
        <CircleHelp size={22}/>
        <div>
          <h3>Still need help?</h3>
          <p>For account access, include the error message and the affected feature when contacting your project support team. Never send passwords, OTPs or secret keys.</p>
        </div>
      </div>
    </section>
  )
}

export function WorkspaceSearch({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [query, setQuery] = useState('')
  const pages = ['Overview', 'BillSense', 'Payments', 'Subscriptions', 'Recovery', 'AI Assistant', 'Settings', 'Help']
  const filtered = pages.filter(page => page.toLowerCase().includes(query.toLowerCase()))

  return (
    <section className="wu-page">
      <div className="wu-heading">
        <div>
          <span className="wu-eyebrow"><Search size={14}/> WORKSPACE SEARCH</span>
          <h2>Find a workspace.</h2>
          <p>Search PayPause sections and jump directly to a feature.</p>
        </div>
        <div className="wu-icon"><Search size={24}/></div>
      </div>
      <div className="wu-card">
        <input className="wu-search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search payments, bills, recovery..." autoFocus/>
        <div className="wu-search-results">
          {filtered.map(page => (
            <button type="button" key={page} onClick={() => onNavigate(page)}>
              <span>{page}</span><ArrowRight size={17}/>
            </button>
          ))}
          {filtered.length === 0 && <p>No matching workspace found.</p>}
        </div>
      </div>
    </section>
  )
}