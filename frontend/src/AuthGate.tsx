import { useEffect, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import type { User } from '@supabase/supabase-js'
import { supabase } from './lib/supabase'
import './AuthGate.css'

type AuthGateProps = {
  children: (user: User) => ReactNode
}

type AuthMode = 'signin' | 'signup' | 'forgot' | 'recovery'

export default function AuthGate({ children }: AuthGateProps) {
  const [session, setSession] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [mode, setMode] = useState<AuthMode>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    let mounted = true

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, nextSession) => {
        if (!mounted) return
        setSession(nextSession)
        if (event === 'PASSWORD_RECOVERY') {
          setMode('recovery')
          setMessage('Choose a new password for your account.')
        }
      }
    )

    supabase.auth.getSession()
      .then(({ data, error: sessionError }) => {
        if (!mounted) return
        if (sessionError) setError(sessionError.message)
        setSession(data.session)
        setLoading(false)
      })
      .catch(() => {
        if (mounted) {
          setError('Unable to initialize authentication. Please refresh.')
          setLoading(false)
        }
      })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setMessage('')

    const cleanEmail = email.trim().toLowerCase()

    if (!cleanEmail || !cleanEmail.includes('@')) {
      setError('Enter a valid email address.')
      return
    }

    if (mode === 'forgot') {
      setBusy(true)
      try {
        const { error: resetError } =
          await supabase.auth.resetPasswordForEmail(cleanEmail, {
            redirectTo: window.location.origin,
          })

        if (resetError) throw resetError
        setMessage('If an account exists for this email, a password reset link has been sent.')
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unable to send reset email.')
      } finally {
        setBusy(false)
      }
      return
    }

    if (password.length < 8) {
      setError('Your password must contain at least 8 characters.')
      return
    }

    if (mode === 'signup' && password !== confirmPassword) {
      setError('Your passwords do not match.')
      return
    }

    setBusy(true)

    try {
      if (mode === 'recovery') {
        const { error: updateError } =
          await supabase.auth.updateUser({ password })

        if (updateError) throw updateError

        await supabase.auth.signOut()
        setSession(null)
        setPassword('')
        setConfirmPassword('')
        setMode('signin')
        setMessage('Password updated successfully. Sign in with your new password.')
      } else if (mode === 'signup') {
        const { data, error: signupError } = await supabase.auth.signUp({
          email: cleanEmail,
          password,
          options: { emailRedirectTo: window.location.origin },
        })

        if (signupError) throw signupError

        setPassword('')
        if (data.session) {
          setSession(data.session)
        } else {
          setMode('signin')
          setMessage('Registration received. Check your email if confirmation is required.')
        }
      } else {
        const { data, error: loginError } =
          await supabase.auth.signInWithPassword({
            email: cleanEmail,
            password,
          })

        if (loginError) throw loginError
        setSession(data.session)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  function changeMode(nextMode: AuthMode) {
    setMode(nextMode)
    setError('')
    setMessage('')
    setPassword('')
    setConfirmPassword('')
  }

  if (session && mode !== 'recovery') {
    return <>{children(session.user)}</>
  }

  if (loading) {
    return (
      <div className="auth-loading">
        <div className="auth-spinner" />
        <span>Preparing your PayPause workspace...</span>
      </div>
    )
  }

  const heading = {
    signin: 'Welcome back.',
    signup: 'Create your account.',
    forgot: 'Reset your password.',
    recovery: 'Choose a new password.',
  }[mode]

  return (
    <main className="auth-page">
      <div className="auth-glow auth-glow-one" />
      <div className="auth-glow auth-glow-two" />

      <section className="auth-card">
        <div className="auth-brand">
          <div className="auth-brand-icon">P</div>
          <span>pay<span>pause</span></span>
        </div>

        <div className="auth-eyebrow">YOUR MONEY, IN CONTROL</div>
        <h1>{heading}</h1>
        <p className="auth-description">
          {mode === 'signin' && 'Sign in to access your personal financial workspace.'}
          {mode === 'signup' && 'Create an account and take control of your payments.'}
          {mode === 'forgot' && 'Enter your registered email to receive a reset link.'}
          {mode === 'recovery' && 'Secure your account with a new password.'}
        </p>

        <form onSubmit={handleSubmit} className="auth-form">
          {mode !== 'recovery' && (
            <label>
              Email address
              <input
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={event => setEmail(event.target.value)}
                required
              />
            </label>
          )}

          {mode !== 'forgot' && (
            <label>
              {mode === 'recovery' ? 'New password' : 'Password'}
              <input
                type="password"
                autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                placeholder="At least 8 characters"
                value={password}
                onChange={event => setPassword(event.target.value)}
                minLength={8}
                required
              />
            </label>
          )}

          {(mode === 'signup' || mode === 'recovery') && (
            <label>
              Confirm password
              <input
                type="password"
                autoComplete="new-password"
                placeholder="Enter password again"
                value={confirmPassword}
                onChange={event => setConfirmPassword(event.target.value)}
                minLength={8}
                required
              />
            </label>
          )}

          {error && <div className="auth-alert auth-error">{error}</div>}
          {message && <div className="auth-alert auth-message">{message}</div>}

          <button className="auth-submit" type="submit" disabled={busy}>
            {busy ? 'Please wait...' : {
              signin: 'Sign in',
              signup: 'Create account',
              forgot: 'Send reset link',
              recovery: 'Update password',
            }[mode]}
            {!busy && mode === 'signin' && <span>→</span>}
          </button>
        </form>

        {mode === 'signin' && (
          <div className="auth-links">
            <button type="button" onClick={() => changeMode('forgot')}>
              Forgot password?
            </button>
            <p>New to PayPause? <button type="button" onClick={() => changeMode('signup')}>Create an account</button></p>
          </div>
        )}

        {mode === 'signup' && (
          <div className="auth-links">
            Already have an account? <button type="button" onClick={() => changeMode('signin')}>Sign in</button>
          </div>
        )}

        {mode === 'forgot' && (
          <div className="auth-links">
            <button type="button" onClick={() => changeMode('signin')}>← Back to sign in</button>
          </div>
        )}

        {mode === 'recovery' && (
          <div className="auth-links">
            <button type="button" onClick={() => changeMode('signin')}>Back to sign in</button>
          </div>
        )}

        <div className="auth-footer">
          Secure authentication powered by Supabase
        </div>
      </section>
    </main>
  )
}
