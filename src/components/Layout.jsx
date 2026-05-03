// src/components/Layout.jsx
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import styles from './Layout.module.css'

export default function Layout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    navigate('/login')
  }

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <div className={styles.logo}>TRADE<span>SPORT</span> AI</div>
        <nav className={styles.nav}>
          <NavLink to="/" end className={({ isActive }) => isActive ? styles.active : ''}>Dashboard</NavLink>
          <NavLink to="/ia" className={({ isActive }) => isActive ? styles.active : ''}>Motor IA</NavLink>
          <NavLink to="/historico" className={({ isActive }) => isActive ? styles.active : ''}>Histórico</NavLink>
        </nav>
        <div className={styles.user}>
          <span className={styles.userEmail}>{user?.email || user?.displayName}</span>
          <button className={styles.logoutBtn} onClick={handleLogout}>Sair</button>
        </div>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  )
}
