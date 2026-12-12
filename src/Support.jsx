import { useState } from 'react'
import { z } from 'zod'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from './useAuth'

const loginSchema = z.object({
  email: z.string().trim().pipe(z.email('Enter a valid email address.')),
  password: z.string().min(1, 'Enter your password.').max(72),
})

function Support() {
  const { signIn } = useAuth()
  const navigate = useNavigate()
  const [values, setValues] = useState({ email: '', password: '' })
  const [fieldErrors, setFieldErrors] = useState({})
  const [requestError, setRequestError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function sendLoginDetails(event) {
    event.preventDefault()
    setRequestError('')

    const validation = loginSchema.safeParse(values)
    if (!validation.success) {
      setFieldErrors(z.flattenError(validation.error).fieldErrors)
      return
    }

    setFieldErrors({})
    setSubmitting(true)
    try {
      await signIn(validation.data)
      navigate('/products')
    } catch (error) {
      setRequestError(error.message || 'We could not sign you in. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-card">
        <span className="auth-icon" aria-hidden="true">↗</span>
        <span className="eyebrow">Welcome back</span>
        <h1>Good to see you.</h1>
        <p className="auth-intro">Sign in to browse the shop and manage your listings.</p>
        <form className="auth-form" onSubmit={sendLoginDetails} noValidate>
          <label>
            Email address
            <input
              autoComplete="email"
              type="email"
              value={values.email}
              onChange={(event) => setValues({ ...values, email: event.target.value })}
              placeholder="you@example.com"
              aria-invalid={Boolean(fieldErrors.email)}
            />
            {fieldErrors.email && <span className="field-error">{fieldErrors.email[0]}</span>}
          </label>
          <label>
            Password
            <input
              autoComplete="current-password"
              type="password"
              value={values.password}
              onChange={(event) => setValues({ ...values, password: event.target.value })}
              placeholder="Your password"
              aria-invalid={Boolean(fieldErrors.password)}
            />
            {fieldErrors.password && <span className="field-error">{fieldErrors.password[0]}</span>}
          </label>
          {requestError && <p className="form-message form-message-error" role="alert">{requestError}</p>}
          <button className="button button-dark auth-submit" type="submit" disabled={submitting}>
            {submitting ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
        <p className="auth-switch">New around here? <Link to="/register">Create an account</Link></p>
      </div>
      <div className="auth-aside">
        <span className="aside-sparkle" aria-hidden="true">✳</span>
        <p>“A little place for<br />the things you love.”</p>
        <span>GOOD THINGS LIVE HERE</span>
      </div>
    </section>
  )
}

export default Support
