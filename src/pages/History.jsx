// src/pages/History.jsx
import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { getUserHistory, updateResult } from '../services/firestore'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import styles from './History.module.css'

const FILTER_PERIODO = ['Todos','7 dias','30 dias']
const FILTER_MERCADO = ['Todos','1X2','Over/Under','Ambas Marcam']
const FILTER_RESULT  = ['Todos','Acertos','Erros','Pendentes']

const CHART_DATA = [
  { name: '1X2', Acertos: 71, Erros: 29 },
  { name: 'Over/Under', Acertos: 68, Erros: 32 },
  { name: 'Ambas Marcam', Acertos: 65, Erros: 35 },
  { name: 'BTTS+Over', Acertos: 58, Erros: 42 },
]

export default function History() {
  const { user } = useAuth()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [fPeriod, setFPeriod] = useState('Todos')
  const [fMkt, setFMkt] = useState('Todos')
  const [fRes, setFRes] = useState('Todos')

  useEffect(() => {
    async function load() {
      if (!user) { setLoading(false); return }
      try {
        const data = await getUserHistory(user.uid)
        setItems(data)
      } catch {
        setItems([])
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [user])

  async function handleResult(id, result) {
    await updateResult(id, result)
    setItems(prev => prev.map(i => i.id === id ? { ...i, result } : i))
  }

  const filtered = items.filter(i => {
    if (fMkt !== 'Todos' && !i.markets?.some(m => m.toLowerCase().includes(fMkt.toLowerCase()))) return false
    if (fRes === 'Acertos' && i.result !== 'ok') return false
    if (fRes === 'Erros' && i.result !== 'err') return false
    if (fRes === 'Pendentes' && i.result !== 'pending') return false
    return true
  })

  const total = filtered.length
  const acertos = filtered.filter(i => i.result === 'ok').length
  const pct = total ? Math.round(acertos / total * 100) : 0
  const roi = ((pct - 52) * 0.1).toFixed(1)

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Histórico de previsões</h1>
        <span className={styles.totalBadge}>{total} previsões</span>
      </div>

      {/* Stats */}
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Precisão geral</div>
          <div className={styles.statVal} style={{ color: 'var(--green)' }}>{pct}%</div>
          <div className={styles.statSub}>{acertos} de {total}</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>ROI estimado</div>
          <div className={styles.statVal} style={{ color: roi > 0 ? 'var(--green)' : 'var(--red)' }}>{roi > 0 ? '+' : ''}{roi}%</div>
          <div className={styles.statSub}>odds médias 1.90</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Acertos</div>
          <div className={styles.statVal} style={{ color: 'var(--green)' }}>{acertos}</div>
          <div className={styles.statSub}>previsões corretas</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Pendentes</div>
          <div className={styles.statVal} style={{ color: 'var(--amber)' }}>{filtered.filter(i => i.result === 'pending').length}</div>
          <div className={styles.statSub}>aguardando resultado</div>
        </div>
      </div>

      {/* Chart */}
      <div className={styles.chartCard}>
        <h2 className={styles.cardTitle}>Desempenho por mercado (30 dias)</h2>
        <div style={{ height: 200 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={CHART_DATA} barSize={20}>
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: 'var(--text2)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--text2)' }} axisLine={false} tickLine={false} domain={[0, 100]} tickFormatter={v => `${v}%`} />
              <Tooltip formatter={(v) => `${v}%`} contentStyle={{ borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface)' }} />
              <Legend iconType="square" iconSize={10} wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="Acertos" fill="#1D9E75" stackId="a" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Erros" fill="#D3D1C7" stackId="a" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Filtros */}
      <div className={styles.filtersRow}>
        <div className={styles.filterGroup}>
          <span className={styles.filterLabel}>Período</span>
          {FILTER_PERIODO.map(f => (
            <button key={f} className={`${styles.pill} ${fPeriod === f ? styles.pillOn : ''}`} onClick={() => setFPeriod(f)}>{f}</button>
          ))}
        </div>
        <div className={styles.filterSep} />
        <div className={styles.filterGroup}>
          <span className={styles.filterLabel}>Mercado</span>
          {FILTER_MERCADO.map(f => (
            <button key={f} className={`${styles.pill} ${fMkt === f ? styles.pillOn : ''}`} onClick={() => setFMkt(f)}>{f}</button>
          ))}
        </div>
        <div className={styles.filterSep} />
        <div className={styles.filterGroup}>
          <span className={styles.filterLabel}>Resultado</span>
          {FILTER_RESULT.map(f => (
            <button key={f} className={`${styles.pill} ${fRes === f ? styles.pillOn : ''}`} onClick={() => setFRes(f)}>{f}</button>
          ))}
        </div>
      </div>

      {/* Tabela */}
      <div className={styles.tableWrap}>
        <div className={styles.tableHeader}>
          <span className={styles.th}>Jogo</span>
          <span className={styles.th}>Mercados</span>
          <span className={styles.th}>Melhor aposta</span>
          <span className={styles.th}>Resultado</span>
        </div>

        {loading && (
          <div className={styles.loadingState}>Carregando histórico...</div>
        )}

        {!loading && filtered.length === 0 && (
          <div className={styles.emptyState}>
            Nenhuma previsão encontrada. <br />
            <span>Use o <strong>Motor IA</strong> para gerar suas primeiras análises.</span>
          </div>
        )}

        {!loading && filtered.map(item => (
          <div key={item.id} className={styles.tableRow}>
            <div>
              <div className={styles.rowGame}>{item.home} × {item.away}</div>
              <div className={styles.rowLeague}>{item.league}</div>
            </div>
            <div className={styles.rowMkts}>
              {(item.markets || []).slice(0, 3).map(m => (
                <span key={m} className={styles.mktTag}>{m}</span>
              ))}
            </div>
            <div className={styles.rowBest}>{item.melhor_aposta || '—'}</div>
            <div className={styles.rowResult}>
              {item.result === 'ok' && <span className={styles.resOk}>Acerto</span>}
              {item.result === 'err' && <span className={styles.resErr}>Erro</span>}
              {item.result === 'pending' && (
                <div className={styles.resPendActions}>
                  <span className={styles.resPend}>Pendente</span>
                  <button className={styles.markOk} onClick={() => handleResult(item.id, 'ok')}>✓</button>
                  <button className={styles.markErr} onClick={() => handleResult(item.id, 'err')}>✗</button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
