// src/pages/Login.jsx
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import styles from './Login.module.css'

export default function Login() {
  const { loginGoogle, loginEmail, registerEmail } = useAuth()
  const navigate = useNavigate()
  const [tab, setTab] = useState('login') // 'login' | 'register'
  const [email, setEmail] = useState('')
  const [pass, setPass] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleGoogle() {
    try {
      setLoading(true)
      await loginGoogle()
      navigate('/')
    } catch (e) {
      setError('Erro ao entrar com Google.')
    } finally {
      setLoading(false)
    }
  }

  async function handleEmail(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      if (tab === 'login') await loginEmail(email, pass)
      else await registerEmail(email, pass)
      navigate('/')
    } catch (e) {
      setError(tab === 'login' ? 'Email ou senha incorretos.' : 'Erro ao criar conta. Tente outro email.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.logo}>TRADE<span>SPORT</span> AI</div>
        <p className={styles.sub}>Previsões inteligentes para trade esportivo</p>

        <div className={styles.tabs}>
          <button className={tab === 'login' ? styles.tabActive : styles.tab} onClick={() => setTab('login')}>Entrar</button>
          <button className={tab === 'register' ? styles.tabActive : styles.tab} onClick={() => setTab('register')}>Criar conta</button>
        </div>

        <button className={styles.googleBtn} onClick={handleGoogle} disabled={loading}>
          <svg width="18" height="18" viewBox="0 0 18 18"><path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.875 2.684-6.615z"/><path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z"/><path fill="#FBBC05" d="M3.964 10.71A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.042l3.007-2.332z"/><path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z"/></svg>
          Continuar com Google
        </button>

        <div className={styles.divider}><span>ou</span></div>

        <form onSubmit={handleEmail} className={styles.form}>
          <input
            type="email" placeholder="Email" value={email}
            onChange={e => setEmail(e.target.value)} required
            className={styles.input}
          />
          <input
            type="password" placeholder="Senha" value={pass}
            onChange={e => setPass(e.target.value)} required
            className={styles.input}
          />
          {error && <p className={styles.error}>{error}</p>}
          <button type="submit" className={styles.submitBtn} disabled={loading}>
            {loading ? 'Aguarde...' : tab === 'login' ? 'Entrar' : 'Criar conta'}
          </button>
        </form>
      </div>
    </div>
  )
}
