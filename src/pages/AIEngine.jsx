// src/pages/AIEngine.jsx
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { analyzeMatch } from '../services/claude'
import { saveAnalysis } from '../services/firestore'
import styles from './AIEngine.module.css'

const LEAGUES = ['Brasileirão Série A','Copa do Brasil','Libertadores','Premier League','La Liga','Champions League','Serie A','Bundesliga']
const RISKS = [
  { value: 'conservador', label: 'Conservador (alta segurança)' },
  { value: 'moderado', label: 'Moderado (equilíbrio)' },
  { value: 'agressivo', label: 'Agressivo (maior retorno)' },
]
const ALL_MARKETS = ['1X2','Over/Under 2.5','Ambas Marcam','BTTS + Over','Escanteios +9.5','Cartões +3.5','1º tempo Over 1.5']

export default function AIEngine() {
  const { user } = useAuth()
  const [home, setHome] = useState('')
  const [away, setAway] = useState('')
  const [league, setLeague] = useState(LEAGUES[0])
  const [risk, setRisk] = useState('moderado')
  const [markets, setMarkets] = useState(['1X2','Over/Under 2.5','Ambas Marcam'])
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  function toggleMarket(m) {
    setMarkets(prev => prev.includes(m) ? prev.filter(x => x !== m) : [...prev, m])
  }

  async function handleAnalyze() {
    if (!home.trim() || !away.trim()) { setError('Preencha os dois times.'); return }
    if (markets.length === 0) { setError('Selecione ao menos um mercado.'); return }
    setError('')
    setLoading(true)
    setResult(null)
    try {
      const data = await analyzeMatch({ home, away, league, risk, markets })
      setResult(data)
      if (user) {
        await saveAnalysis(user.uid, {
          home, away, league, risk, markets,
          resumo: data.resumo, picks: data.picks,
          melhor_aposta: data.melhor_aposta,
        })
      }
    } catch (e) {
      setError('Erro ao gerar análise. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  const confColor = (c) => c === 'Alta' ? styles.confHigh : c === 'Média' ? styles.confMed : styles.confLow

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Motor de IA</h1>
        <div className={styles.statusBadge}>
          <span className={styles.statusDot} />
          Claude API conectado
        </div>
      </div>

      <div className={styles.layout}>
        {/* Formulário */}
        <div className={styles.form}>
          <div className={styles.formCard}>
            <h2 className={styles.formTitle}>Configurar análise</h2>
            <div className={styles.grid2}>
              <div className={styles.field}>
                <label className={styles.label}>Time da casa</label>
                <input className={styles.input} value={home} onChange={e => setHome(e.target.value)} placeholder="Ex: Flamengo" />
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Time visitante</label>
                <input className={styles.input} value={away} onChange={e => setAway(e.target.value)} placeholder="Ex: Palmeiras" />
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Competição</label>
                <select className={styles.select} value={league} onChange={e => setLeague(e.target.value)}>
                  {LEAGUES.map(l => <option key={l}>{l}</option>)}
                </select>
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Perfil de risco</label>
                <select className={styles.select} value={risk} onChange={e => setRisk(e.target.value)}>
                  {RISKS.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
                </select>
              </div>
            </div>

            <label className={styles.label} style={{ display: 'block', marginBottom: '.5rem' }}>Mercados a analisar</label>
            <div className={styles.marketPills}>
              {ALL_MARKETS.map(m => (
                <button
                  key={m}
                  className={`${styles.pill} ${markets.includes(m) ? styles.pillOn : ''}`}
                  onClick={() => toggleMarket(m)}
                >
                  {m}
                </button>
              ))}
            </div>

            {error && <p className={styles.error}>{error}</p>}

            <button className={styles.runBtn} onClick={handleAnalyze} disabled={loading}>
              {loading ? 'Analisando...' : 'Gerar análise com IA ↗'}
            </button>
          </div>
        </div>

        {/* Resultado */}
        <div className={styles.output}>
          <div className={styles.outputCard}>
            <div className={styles.outputHeader}>
              <span className={styles.outputTitle}>
                {result ? `${home} × ${away}` : 'Resultado da análise'}
              </span>
              {loading && <span className={styles.badgeLoading}>Analisando...</span>}
              {result && !loading && <span className={styles.badgeDone}>Análise pronta</span>}
            </div>

            {!result && !loading && (
              <div className={styles.placeholder}>
                <span className={styles.placeholderIcon}>⚽</span>
                <p>Configure o jogo e clique em <strong>Gerar análise com IA</strong></p>
              </div>
            )}

            {loading && (
              <div className={styles.skeleton}>
                {[80,60,90,50,75].map((w, i) => (
                  <div key={i} className={styles.skeletonLine} style={{ width: `${w}%` }} />
                ))}
              </div>
            )}

            {result && !loading && (
              <div className={styles.result}>
                <div className={styles.aiSection}>
                  <div className={styles.aiLabel}>Resumo</div>
                  <p className={styles.aiText}>{result.resumo}</p>
                </div>
                <div className={styles.aiSection}>
                  <div className={styles.aiLabel}>Fatores-chave</div>
                  <p className={styles.aiText}>{result.fatores_chave}</p>
                </div>

                <div className={styles.aiLabel} style={{ marginBottom: '.5rem' }}>Picks recomendados</div>
                <div className={styles.picksGrid}>
                  {(result.picks || []).map((p, i) => (
                    <div key={i} className={`${styles.pickCard} ${confColor(p.confianca)}`}>
                      <div className={styles.pickMkt}>{p.mercado}</div>
                      <div className={styles.pickVal}>{p.pick}</div>
                      {p.pct && <div className={styles.pickPct}>{p.pct}%</div>}
                      <div className={styles.pickConf}>{p.confianca}</div>
                      <div className={styles.pickJust}>{p.justificativa}</div>
                    </div>
                  ))}
                </div>

                <div className={styles.bestBet}>
                  <div className={styles.aiLabel}>Melhor aposta</div>
                  <p className={styles.bestBetText}>{result.melhor_aposta}</p>
                </div>

                {result.risco_geral && (
                  <div className={styles.riskRow}>
                    <span className={styles.riskLabel}>Risco geral ({risk})</span>
                    <div className={styles.riskTrack}>
                      <div
                        className={styles.riskBar}
                        style={{
                          width: `${result.risco_geral}%`,
                          background: result.risco_geral < 40 ? 'var(--green)' : result.risco_geral < 65 ? 'var(--amber)' : 'var(--red)'
                        }}
                      />
                    </div>
                    <span className={styles.riskVal}>{result.risco_geral}%</span>
                  </div>
                )}

                <p className={styles.disclaimer}>
                  Análise gerada por IA com base em padrões históricos. Não constitui garantia de resultado. Aposte com responsabilidade.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
