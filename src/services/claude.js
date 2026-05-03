// src/services/claude.js
// Chama a API do Claude para gerar análises de jogos

const ANTHROPIC_API_URL = 'https://api.anthropic.com/v1/messages'

export async function analyzeMatch({ home, away, league, risk, markets }) {
  const marketsStr = markets.join(', ')

  const prompt = `Você é um analista especialista em trade esportivo e apostas de futebol no Brasil.
Analise o jogo abaixo e retorne APENAS um JSON válido, sem markdown, sem texto extra.

Jogo: ${home} (casa) vs ${away} (visitante)
Competição: ${league}
Perfil de risco do apostador: ${risk}
Mercados solicitados: ${marketsStr}

Retorne este JSON exato:
{
  "resumo": "2-3 frases sobre o confronto, contexto e momento das equipes",
  "fatores_chave": "2-3 fatores estatísticos que mais influenciam este jogo",
  "picks": [
    {"mercado": "nome do mercado", "pick": "aposta recomendada", "confianca": "Alta|Média|Baixa", "pct": 65, "justificativa": "1 frase curta"},
    {"mercado": "nome do mercado", "pick": "aposta recomendada", "confianca": "Alta|Média|Baixa", "pct": 58, "justificativa": "1 frase curta"}
  ],
  "risco_geral": 55,
  "melhor_aposta": "qual o pick mais seguro com uma breve justificativa"
}`

  const response = await fetch(ANTHROPIC_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      messages: [{ role: 'user', content: prompt }],
    }),
  })

  if (!response.ok) throw new Error('Erro na API do Claude')

  const data = await response.json()
  const raw = data.content.map((i) => i.text || '').join('').replace(/```json|```/g, '').trim()
  return JSON.parse(raw)
}
