import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '@state/AuthContext'
import type { FormEvent } from 'react'

const Login = () => {
  const { t } = useTranslation()
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const from = (location.state as { from?: { pathname: string } })?.from?.pathname ?? '/'

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!username.trim() || !password.trim()) {
      setError(t('auth.errors.required'))
      return
    }
    void (async () => {
      const authenticated = await login({ username: username.trim(), password: password.trim() })
      if (!authenticated) {
        setError(t('auth.errors.invalid'))
        return
      }
      navigate(from, { replace: true })
    })()
  }

  return (
    <section className="page auth-page">
      <header>
        <p className="eyebrow">{t('auth.eyebrow')}</p>
        <h1>{t('auth.title')}</h1>
        <p className="muted-text">{t('auth.subtitle')}</p>
      </header>
      <form className="auth-form" onSubmit={handleSubmit}>
        <label>
          <span>{t('auth.username')}</span>
          <input
            value={username}
            onChange={(event) => {
              setUsername(event.target.value)
              setError('')
            }}
            placeholder={t('auth.usernamePlaceholder')}
            autoComplete="username"
          />
        </label>
        <label>
          <span>{t('auth.password')}</span>
          <input
            type="password"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value)
              setError('')
            }}
            placeholder={t('auth.passwordPlaceholder')}
            autoComplete="current-password"
          />
        </label>
        {error && <p className="error-text">{error}</p>}
        <button type="submit" className="pill-button auth-button">
          {t('auth.enter')}
        </button>
      </form>
    </section>
  )
}

export default Login
