// src/pages/MatchDetail.jsx
import { useNavigate, useParams } from 'react-router-dom'
import { useState } from 'react'
import styles from './MatchDetail.module.css'

const MATCHES = {
  '1': {
    league: 'Brasileirão Série A', round: 'Rodada 12', time: '16:00',
    home: 'Flamengo', homeShort: 'FLA', homeRank: '3º · 22pts', homeForm: ['V','V','V','E','V'],
    away: 'Palmeiras', awayShort: 'PAL', awayRank: '1º · 28pts', awayForm: ['V','E','V','V','V'],
    conf: 'Alta',
    analysis: 'Clássico equilibrado com tendência ofensiva. Flamengo tem média de 2.1 gols em casa nos últimos 8 jogos. Palmeiras sofreu gols em 6 dos últimos 7 confrontos fora. Modelo favorece Over 2.5 e Ambas Marcam com alta confiança.',
    markets: [
      { name: 'Resultado (1X2)', picks: [{ l: 'Flamengo', p: '42%', w: false }, { l: 'Empate', p: '22%', w: false }, { l: 'Palmeiras', p: '36%', w: false }] },
      { name: 'Over/Under 2.5', picks: [{ l: 'Over 2.5', p: '63%', w: true }, { l: 'Under 2.5', p: '37%', w: false }] },
      { name: 'Ambas Marcam', picks: [{ l: 'Sim', p: '71%', w: true }, { l: 'Não', p: '29%', w: false }] },
      { name: 'BTTS + Over 2.5', picks: [{ l: 'Sim', p: '58%', w: true }, { l: 'Não', p: '42%', w: false }] },
    ],
    stats: [
      { label: 'Gols marcados/jogo', home: '2.1', away: '1.8', homeW: 54 },
      { label: 'Posse de bola', home: '54%', away: '58%', homeW: 48 },
      { label: 'Chutes a gol', home: '6.2', away: '5.8', homeW: 52 },
      { label: 'Escanteios/jogo', home: '5.4', away: '6.1', homeW: 47 },
      { label: 'Gols sofridos/jogo', home: '1.0', away: '0.9', homeW: 53 },
    ],
    h2h: [
      { date: 'Mar 2025', score: '2-1', w: 'h' }, { date: 'Nov 2024', score: '1-1', w: 'e' },
      { date: 'Jul 2024', score: '0-2', w: 'a' }, { date: 'Abr 2024', score: '3-2', w: 'h' },
      { date: 'Nov 2023', score: '2-2', w: 'e' }, { date: 'Jul 2023', score: '1-0', w: 'h' },
      { date: 'Mar 2023', score: '0-1', w: 'a' }, { date: 'Nov 2022', score: '2-1', w: 'h' },
    ],
    odds: [
      { name: 'Flamengo (1)', vals: ['2.10','2.05','2.15'], best: 2 },
      { name: 'Empate (X)', vals: ['3.40','3.50','3.35'], best: 1 },
      { name: 'Palmeiras (2)', vals: ['3.20','3.30','3.25'], best: 1 },
      { name: 'Over 2.5', vals: ['1.85','1.90','1.88'], best: 1 },
      { name: 'Under 2.5', vals: ['1.95','1.92','1.97'], best: 2 },
      { name: 'Ambas Marcam', vals: ['1.75','1.80','1.78'], best: 1 },
    ],
  },
}

const TABS = ['Previsões', 'Estatísticas', 'H2H', 'Odds']
const FORM_COLOR = { V: styles.formV, E: styles.formE, D: styles.formD }

export default function MatchDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [tab, setTab] = useState(0)
  const m = MATCHES[id]

  if (!m) return (
    <div className={styles.notFound}>
      <p>Jogo não encontrado.</p>
      <button onClick={() => navigate('/')}>← Voltar</button>
    </div>
  )

  const h2hHome = m.h2h.filter(h => h.w === 'h').length
  const h2hAway = m.h2h.filter(h => h.w === 'a').length
  const h2hDraw = m.h2h.filter(h => h.w === 'e').length
  const h2hOver = m.h2h.filter(h => { const g = h.score.split('-').reduce((a, b) => a + +b, 0); return g > 2 }).length

  return (
    <div className={styles.page}>
      <button className={styles.back} onClick={() => navigate('/')}>← Voltar</button>

      {/* Hero */}
      <div className={styles.hero}>
        <div className={styles.heroTop}>
          <span className={styles.heroLeague}>{m.league} · {m.round}</span>
          <span className={`${styles.confPill} ${m.conf === 'Alta' ? styles.confHigh : styles.confMed}`}>{m.conf} confiança</span>
        </div>
        <div className={styles.teamsGrid}>
          <div className={styles.teamCol}>
            <div className={styles.badge} style={{ background: 'var(--green-light)', color: 'var(--green-text)' }}>{m.homeShort}</div>
            <span className={styles.teamName}>{m.home}</span>
            <span className={styles.teamRank}>{m.homeRank}</span>
            <div className={styles.formRow}>
              {m.homeForm.map((f, i) => <span key={i} className={`${styles.formDot} ${FORM_COLOR[f] || styles.formD}`}>{f}</span>)}
            </div>
          </div>
          <div className={styles.vsCol}>
            <span className={styles.vs}>VS</span>
            <span className={styles.time}>{m.time}</span>
          </div>
          <div className={`${styles.teamCol} ${styles.teamRight}`}>
            <div className={styles.badge} style={{ background: 'var(--red-light)', color: 'var(--red-text)', marginLeft: 'auto' }}>{m.awayShort}</div>
            <span className={styles.teamName}>{m.away}</span>
            <span className={styles.teamRank}>{m.awayRank}</span>
            <div className={`${styles.formRow} ${styles.formRight}`}>
              {m.awayForm.map((f, i) => <span key={i} className={`${styles.formDot} ${FORM_COLOR[f] || styles.formD}`}>{f}</span>)}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className={styles.tabs}>
        {TABS.map((t, i) => (
          <button key={t} className={`${styles.tab} ${tab === i ? styles.tabActive : ''}`} onClick={() => setTab(i)}>{t}</button>
        ))}
      </div>

      {/* Previsões */}
      {tab === 0 && (
        <div className={styles.panel}>
          <div className={styles.aiBox}>
            <div className={styles.aiLabel}>Análise IA</div>
            <p className={styles.aiText}>{m.analysis}</p>
          </div>
          <div className={styles.mktGrid}>
            {m.markets.map(mk => (
              <div key={mk.name} className={styles.mktCard}>
                <div className={styles.mktName}>{mk.name}</div>
                <div className={styles.mktPicks}>
                  {mk.picks.map(p => (
                    <div key={p.l} className={`${styles.pick} ${p.w ? styles.pickWinner : ''}`}>
                      <span className={styles.pickLabel}>{p.l}</span>
                      <span className={styles.pickPct}>{p.p}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Estatísticas */}
      {tab === 1 && (
        <div className={styles.panel}>
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>Médias por jogo (temporada)</h3>
            {m.stats.map(s => (
              <div key={s.label} className={styles.statBar}>
                <div className={styles.statBarLabel}>
                  <span>{s.label}</span>
                  <div className={styles.statBarVals}>
                    <span style={{ color: 'var(--green)' }}>{m.homeShort} {s.home}</span>
                    <span style={{ color: 'var(--red)' }}>{m.awayShort} {s.away}</span>
                  </div>
                </div>
                <div className={styles.barTrack}>
                  <div className={styles.barHome} style={{ width: `${s.homeW}%` }} />
                  <div className={styles.barAway} style={{ width: `${100 - s.homeW}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* H2H */}
      {tab === 2 && (
        <div className={styles.panel}>
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>Últimos {m.h2h.length} confrontos diretos</h3>
            <div className={styles.h2hSummary}>
              <div className={styles.h2hStat}><span className={styles.h2hNum} style={{ color: 'var(--green)' }}>{h2hHome}</span><span className={styles.h2hLbl}>Vitórias {m.homeShort}</span></div>
              <div className={styles.h2hStat}><span className={styles.h2hNum}>{h2hDraw}</span><span className={styles.h2hLbl}>Empates</span></div>
              <div className={styles.h2hStat}><span className={styles.h2hNum} style={{ color: 'var(--red)' }}>{h2hAway}</span><span className={styles.h2hLbl}>Vitórias {m.awayShort}</span></div>
              <div className={styles.h2hStat}><span className={styles.h2hNum}>{Math.round(h2hOver / m.h2h.length * 100)}%</span><span className={styles.h2hLbl}>Over 2.5</span></div>
            </div>
            {m.h2h.map((h, i) => (
              <div key={i} className={styles.h2hRow}>
                <span className={styles.h2hDate}>{h.date}</span>
                <span className={styles.h2hTeams}>{m.home} × {m.away}</span>
                <span className={styles.h2hScore}>{h.score}</span>
                <span className={`${styles.h2hBadge} ${h.w === 'h' ? styles.h2hH : h.w === 'a' ? styles.h2hA : styles.h2hE}`}>
                  {h.w === 'h' ? m.homeShort : h.w === 'a' ? m.awayShort : 'EMP'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Odds */}
      {tab === 3 && (
        <div className={styles.panel}>
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>Comparativo de odds</h3>
            <div className={styles.oddsHeader}>
              <span className={styles.oddsMkt}>Mercado</span>
              <div className={styles.oddsHouses}>
                <span>Bet365</span><span>Sportingbet</span><span>Betano</span>
              </div>
            </div>
            {m.odds.map((o, i) => (
              <div key={i} className={styles.oddsRow}>
                <span className={styles.oddsName}>{o.name}</span>
                <div className={styles.oddsVals}>
                  {o.vals.map((v, j) => (
                    <span key={j} className={`${styles.odd} ${j === o.best ? styles.oddBest : ''}`}>{v}</span>
                  ))}
                </div>
              </div>
            ))}
            <p className={styles.oddsNote}>Odd destacada = melhor valor identificado pelo modelo</p>
          </div>
        </div>
      )}
    </div>
  )
}
