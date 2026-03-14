import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'

const authErrors = {
  'auth/email-already-in-use': 'This email is already registered. Try logging in.',
  'auth/invalid-credential': 'Incorrect email or password.',
  'auth/invalid-email': 'Please enter a valid email address.',
  'auth/missing-password': 'Please enter your password.',
  'auth/weak-password': 'Password should be at least 6 characters long.',
}

export default function AuthForm() {
  const { signUp, logIn } = useAuth()
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const isSignup = mode === 'signup'

  const onSubmit = async (event) => {
    event.preventDefault()
    setLoading(true)
    setError('')

    try {
      if (isSignup) {
        await signUp(email.trim(), password)
      } else {
        await logIn(email.trim(), password)
      }
    } catch (err) {
      setError(authErrors[err.code] ?? 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-card">
      <h1>Cloud Notes</h1>
      <p className="subtitle">Secure notes that follow you anywhere.</p>

      <div className="auth-toggle" role="tablist" aria-label="Choose login mode">
        <button
          className={!isSignup ? 'active' : ''}
          onClick={() => setMode('login')}
          type="button"
        >
          Log in
        </button>
        <button
          className={isSignup ? 'active' : ''}
          onClick={() => setMode('signup')}
          type="button"
        >
          Sign up
        </button>
      </div>

      <form onSubmit={onSubmit} className="auth-form">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          autoComplete={isSignup ? 'new-password' : 'current-password'}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={6}
        />

        {error && <p className="error-text">{error}</p>}

        <button type="submit" className="primary" disabled={loading}>
          {loading ? 'Please wait...' : isSignup ? 'Create account' : 'Log in'}
        </button>
      </form>
    </div>
  )
}
