import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { api } from './api'

function Signup() {
  const [requestError, setRequestError] = useState('')
  const [registered, setRegistered] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { role: 'buyer' } })

  async function registration(details) {
    setRequestError('')
    try {
      await api.register(details)
      setRegistered(true)
    } catch (error) {
      setRequestError(error.message || 'We could not create your account. Please try again.')
    }
  }

  if (registered) {
    return (
      <section className="auth-page">
        <div className="auth-card success-card">
          <span className="auth-icon" aria-hidden="true">✓</span>
          <span className="eyebrow">You’re in</span>
          <h1>Your account is ready.</h1>
          <p className="auth-intro">Sign in with your new details to explore the marketplace.</p>
          <Link className="button button-dark auth-submit" to="/support">Go to sign in</Link>
        </div>
        <div className="auth-aside">
          <span className="aside-sparkle" aria-hidden="true">✳</span>
          <p>“Good things<br />start somewhere.”</p>
          <span>WELCOME TO GOODFINDS</span>
        </div>
      </section>
    )
  }

  return (
    <section className="auth-page">
      <div className="auth-card">
        <span className="auth-icon" aria-hidden="true">✳</span>
        <span className="eyebrow">A good place to begin</span>
        <h1>Make yourself<br />at home.</h1>
        <p className="auth-intro">Create an account to find your next favorite thing—or share something you’ve made.</p>
        <form className="auth-form" onSubmit={handleSubmit(registration)} noValidate>
          <label>
            Username
            <input
              autoComplete="username"
              placeholder="Letters, numbers, and _"
              aria-invalid={Boolean(errors.username)}
              {...register('username', {
                required: 'Choose a username.',
                minLength: { value: 3, message: 'Use at least 3 characters.' },
                maxLength: { value: 30, message: 'Use no more than 30 characters.' },
                pattern: { value: /^[a-zA-Z0-9_]+$/, message: 'Use only letters, numbers, and _.' },
              })}
            />
            {errors.username && <span className="field-error">{errors.username.message}</span>}
          </label>
          <label>
            Email address
            <input
              autoComplete="email"
              type="email"
              placeholder="you@example.com"
              aria-invalid={Boolean(errors.email)}
              {...register('email', {
                required: 'Enter your email address.',
                pattern: { value: /^\S+@\S+$/i, message: 'Enter a valid email address.' },
              })}
            />
            {errors.email && <span className="field-error">{errors.email.message}</span>}
          </label>
          <label>
            Password
            <input
              autoComplete="new-password"
              type="password"
              placeholder="At least 8 characters"
              aria-invalid={Boolean(errors.password)}
              {...register('password', {
                required: 'Choose a password.',
                minLength: { value: 8, message: 'Use at least 8 characters.' },
                maxLength: { value: 72, message: 'Use no more than 72 characters.' },
                validate: {
                  lowercase: (value) => /[a-z]/.test(value) || 'Add a lowercase letter.',
                  uppercase: (value) => /[A-Z]/.test(value) || 'Add an uppercase letter.',
                  number: (value) => /[0-9]/.test(value) || 'Add a number.',
                },
              })}
            />
            {errors.password && <span className="field-error">{errors.password.message}</span>}
            <span className="field-hint">Include an uppercase letter, a lowercase letter, and a number.</span>
          </label>
          <label>
            I’d like to
            <select {...register('role', { required: true })}>
              <option value="buyer">Shop and discover</option>
              <option value="seller">Sell my products</option>
            </select>
          </label>
          {requestError && <p className="form-message form-message-error" role="alert">{requestError}</p>}
          <button className="button button-dark auth-submit" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Creating account…' : 'Create my account'}
          </button>
        </form>
        <p className="auth-switch">Already have an account? <Link to="/support">Sign in</Link></p>
      </div>
      <div className="auth-aside">
        <span className="aside-sparkle" aria-hidden="true">✳</span>
        <p>“A little place for<br />the things you love.”</p>
        <span>GOOD THINGS LIVE HERE</span>
      </div>
    </section>
  )
}

export default Signup
