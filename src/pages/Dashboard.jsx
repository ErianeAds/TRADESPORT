// src/pages/Dashboard.jsx
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import styles from './Dashboard.module.css'

const STATS = [
  { label: 'Precisão (30d)', value: '71%', sub: '+3% vs mês anterior', color: 'green' },
  { label: 'ROI médio', value: '+8.4%', sub: 'Baseado em odds médias', color: 'green' },
  { label: 'Jogos hoje', value: '12', sub: '4 alta confiança', color: 'amber' },
  { label: 'Sequência atual', value: '7', sub: 'acertos seguidos', color: 'green' },
]

const MATCHES = [
  {
    id: '1', league: 'Brasileirão Série A', time: '16:00', conf: 'Alta',
    home: 'Flamengo', homeForm: ['V','V','V','E','V'],
    away: 'Palmeiras', awayForm: ['V','E','V','V','V'],
    markets: [
      { name: '1X2', picks: [{ l: 'Flamengo', p: '42%', w: false }, { l: 'Empate', p: '22%', w: false }, { l: 'Palmeiras', p: '36%', w: false }] },
      { name: 'Over/Under 2.5', picks: [{ l: 'Over', p: '63%', w: true }, { l: 'Under', p: '37%', w: false }] },
      { name: 'Ambas Marcam', picks: [{ l: 'Sim', p: '71%', w: true }, { l: 'Não', p: '29%', w: false }] },
    ],
  },
  {
    id: '2', league: 'Premier League', time: '13:30', conf: 'Alta',
    home: 'Arsenal', homeForm: ['V','V','E','V','V'],
    away: 'Man City', awayForm: ['V','V','V','V','E'],
    markets: [
      { name: '1X2', picks: [{ l: 'Arsenal', p: '35%', w: false }, { l: 'Empate', p: '28%', w: false }, { l: 'Man City', p: '37%', w: true }] },
      { name: 'Over/Under 2.5', picks: [{ l: 'Over', p: '59%', w: true }, { l: 'Under', p: '41%', w: false }] },
      { name: 'Ambas Marcam', picks: [{ l: 'Sim', p: '68%', w: true }, { l: 'Não', p: '32%', w: false }] },
    ],
  },
  {
    id: '3', league: 'La Liga', time: '21:00', conf: 'Média',
    home: 'Real Madrid', homeForm: ['V','V','V','V','V'],
    away: 'Atlético Madrid', awayForm: ['E','V','E','V','V'],
    markets: [
      { name: '1X2', picks: [{ l: 'Real', p: '55%', w: true }, { l: 'Empate', p: '25%', w: false }, { l: 'Atlético', p: '20%', w: false }] },
      { name: 'Over/Under 2.5', picks: [{ l: 'Over', p: '48%', w: false }, { l: 'Under', p: '52%', w: true }] },
      { name: 'Ambas Marcam', picks: [{ l: 'Sim', p: '44%', w: false }, { l: 'Não', p: '56%', w: true }] },
    ],
  },
]

const FORM_COLOR = { V: styles.formV, E: styles.formE, D: styles.formD }

export default function Dashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const name = user?.displayName?.split(' ')[0] || 'Apostador'

  return (
    <div className={styles.page}>
      <div className={styles.welcome}>
        <div>
          <h1 className={styles.title}>Olá, {name} 👋</h1>
          <p className={styles.date}>
            {new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}
          </p>
        </div>
        <button className={styles.aiBtn} onClick={() => navigate('/ia')}>
          Analisar jogo com IA ↗
        </button>
      </div>

      <div className={styles.statsGrid}>
        {STATS.map(s => (
          <div key={s.label} className={styles.statCard}>
            <div className={styles.statLabel}>{s.label}</div>
            <div className={styles.statVal}>{s.value}</div>
            <div className={`${styles.statSub} ${styles[s.color]}`}>{s.sub}</div>
          </div>
        ))}
      </div>

      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>Jogos de hoje</h2>
        <span className={styles.sectionCount}>{MATCHES.length} jogos</span>
      </div>

      <div className={styles.matchList}>
        {MATCHES.map(m => (
          <div
            key={m.id}
            className={styles.matchCard}
            onClick={() => navigate(`/jogo/${m.id}`)}
          >
            <div className={styles.matchTop}>
              <span className={styles.matchLeague}>{m.league} · {m.time}</span>
              <span className={`${styles.confPill} ${m.conf === 'Alta' ? styles.confHigh : styles.confMed}`}>
                {m.conf}
              </span>
            </div>
            <div className={styles.matchTeams}>
              <div className={styles.teamBlock}>
                <span className={styles.teamName}>{m.home}</span>
                <div className={styles.formRow}>
                  {m.homeForm.map((f, i) => (
                    <span key={i} className={`${styles.formDot} ${FORM_COLOR[f] || styles.formD}`}>{f}</span>
                  ))}
                </div>
              </div>
              <span className={styles.vsLabel}>VS</span>
              <div className={`${styles.teamBlock} ${styles.teamRight}`}>
                <span className={styles.teamName}>{m.away}</span>
                <div className={styles.formRow}>
                  {m.awayForm.map((f, i) => (
                    <span key={i} className={`${styles.formDot} ${FORM_COLOR[f] || styles.formD}`}>{f}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className={styles.marketsRow}>
              {m.markets.map(mkt => (
                <div key={mkt.name} className={styles.mktBox}>
                  <div className={styles.mktName}>{mkt.name}</div>
                  <div className={styles.mktPicks}>
                    {mkt.picks.map(p => (
                      <div key={p.l} className={`${styles.mktPick} ${p.w ? styles.mktWinner : ''}`}>
                        <span className={styles.mktPickLabel}>{p.l}</span>
                        <span className={styles.mktPickPct}>{p.p}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
