import { useEffect, useMemo, useState } from 'react'
import {
  CONTENT_GAPS_NOTICE,
  GAME_CHALLENGES,
  GAME_PHASES,
  MECHANIC_GUIDE,
  buildChallengeLayout,
  getChallengeById,
  getChallengeUnitCount,
  getChallengesByPhase,
  getExamTopicById,
  getPhaseById,
} from '../../data/bromatologiaGameData'
import {
  buildMatchRaioX,
  createNewGameMatch,
  evaluateChallengeSubmission,
  loadBromatologiaGameStore,
  saveBromatologiaGameStore,
} from '../../services/bromatologiaGameStore'

const PAIR_COLORS = ['#38bdf8', '#2dd4bf', '#a78bfa', '#f472b6', '#fbbf24', '#34d399']

function formatElapsed(totalSeconds) {
  const mins = Math.floor((totalSeconds || 0) / 60)
  const secs = (totalSeconds || 0) % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

function formatDatePtBr(ts) {
  if (!ts) return new Date().toLocaleDateString('pt-BR')
  const d = new Date(ts)
  if (Number.isNaN(d.getTime())) return new Date().toLocaleDateString('pt-BR')
  return `${d.toLocaleDateString('pt-BR')} às ${d.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  })}`
}

export default function BromatologiaGame({ onExitToApostilas }) {
  const [store, setStore] = useState(() => loadBromatologiaGameStore())
  const [screen, setScreen] = useState(() => {
    const initial = loadBromatologiaGameStore()
    if (initial.activeMatch && initial.activeMatch.status === 'playing') {
      return 'play'
    }
    return 'hub'
  })

  // Modo de tentativa voluntária isolada (a partir do Raio-X — nunca altera 1ª tentativa)
  const [voluntaryRetryContext, setVoluntaryRetryContext] = useState(null)
  const [voluntaryDraft, setVoluntaryDraft] = useState(null)
  const [voluntaryResult, setVoluntaryResult] = useState(null)

  // Seleções temporárias de interação por toque / teclado
  const [selectedLeftId, setSelectedLeftId] = useState(null)
  const [selectedClassifyItemId, setSelectedClassifyItemId] = useState(null)
  const [draggingId, setDraggingId] = useState(null)
  const [zoomedImage, setZoomedImage] = useState(null)
  const [expandedRaioXId, setExpandedRaioXId] = useState(null)
  const [showAllRaioX, setShowAllRaioX] = useState(false)
  const [showGapsNotice, setShowGapsNotice] = useState(false)
  const [showGuideExample, setShowGuideExample] = useState(true)

  const activeMatch = store.activeMatch
  const timerEnabled = Boolean(store.timerEnabled)

  // Persiste alterações no localStorage
  useEffect(() => {
    saveBromatologiaGameStore(store)
  }, [store])

  // Fecha zoom de imagem com tecla Escape
  useEffect(() => {
    if (!zoomedImage) return undefined
    function handleKeyDown(ev) {
      if (ev.key === 'Escape') {
        setZoomedImage(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [zoomedImage])

  // Cronômetro opcional (não bloqueia nem penaliza o estudo)
  useEffect(() => {
    if (screen !== 'play' || !timerEnabled || !activeMatch || activeMatch.status !== 'playing') {
      return undefined
    }
    if (voluntaryRetryContext) return undefined
    const interval = window.setInterval(() => {
      setStore((prev) => {
        if (!prev.activeMatch || prev.activeMatch.status !== 'playing') return prev
        return {
          ...prev,
          activeMatch: {
            ...prev.activeMatch,
            elapsedSeconds: (prev.activeMatch.elapsedSeconds || 0) + 1,
          },
        }
      })
    }, 1000)
    return () => window.clearInterval(interval)
  }, [screen, timerEnabled, activeMatch, voluntaryRetryContext])

  const currentChallenge = useMemo(() => {
    if (voluntaryRetryContext) {
      const id = voluntaryRetryContext.challengeIds[voluntaryRetryContext.index]
      return getChallengeById(id)
    }
    if (!activeMatch) return null
    const id = activeMatch.challengeIds[activeMatch.currentIndex]
    return getChallengeById(id)
  }, [activeMatch, voluntaryRetryContext])

  const currentPhase = useMemo(
    () => (currentChallenge ? getPhaseById(currentChallenge.phaseId) : null),
    [currentChallenge],
  )

  const currentLayout = useMemo(() => {
    if (!currentChallenge) return null
    if (voluntaryRetryContext) {
      return voluntaryRetryContext.layouts[currentChallenge.id] || buildChallengeLayout(currentChallenge)
    }
    return activeMatch?.layouts?.[currentChallenge.id] || buildChallengeLayout(currentChallenge)
  }, [activeMatch, currentChallenge, voluntaryRetryContext])

  const currentDraft = useMemo(() => {
    if (!currentChallenge) return {}
    if (voluntaryRetryContext) {
      if (voluntaryDraft) return voluntaryDraft
      if (currentChallenge.type === 'order') {
        return { orderedIds: currentLayout?.initialOrder || currentChallenge.steps.map((s) => s.id) }
      }
      return {}
    }
    const saved = activeMatch?.drafts?.[currentChallenge.id]
    if (saved) return saved
    if (currentChallenge.type === 'order') {
      return { orderedIds: currentLayout?.initialOrder || currentChallenge.steps.map((s) => s.id) }
    }
    return {}
  }, [activeMatch, currentChallenge, currentLayout, voluntaryRetryContext, voluntaryDraft])

  const currentConfirmedResult = useMemo(() => {
    if (!currentChallenge) return null
    if (voluntaryRetryContext) return voluntaryResult
    return activeMatch?.firstAttemptResults?.[currentChallenge.id] || null
  }, [activeMatch, currentChallenge, voluntaryRetryContext, voluntaryResult])

  // Qual partida alimentar o Raio-X
  const matchForRaioX = useMemo(() => {
    if (screen === 'raiox') {
      if (activeMatch && activeMatch.status === 'completed') return activeMatch
      return store.lastCompletedMatch || activeMatch
    }
    return store.lastCompletedMatch
  }, [screen, activeMatch, store.lastCompletedMatch])

  const raioX = useMemo(() => buildMatchRaioX(matchForRaioX), [matchForRaioX])

  function resetTempSelections() {
    setSelectedLeftId(null)
    setSelectedClassifyItemId(null)
    setDraggingId(null)
  }

  function handleToggleTimer() {
    setStore((prev) => ({
      ...prev,
      timerEnabled: !prev.timerEnabled,
      activeMatch: prev.activeMatch
        ? { ...prev.activeMatch, timerEnabled: !prev.timerEnabled }
        : prev.activeMatch,
    }))
  }

  function handleStartMatch(phaseId = null) {
    const newMatch = createNewGameMatch({ phaseId, timerEnabled })
    setVoluntaryRetryContext(null)
    setVoluntaryDraft(null)
    setVoluntaryResult(null)
    resetTempSelections()
    setStore((prev) => ({
      ...prev,
      activeMatch: newMatch,
    }))
    setScreen('play')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleResumeMatch() {
    if (!activeMatch) return
    setVoluntaryRetryContext(null)
    setVoluntaryDraft(null)
    setVoluntaryResult(null)
    resetTempSelections()
    if (activeMatch.status === 'completed') {
      setScreen('raiox')
      return
    }
    setStore((prev) => ({
      ...prev,
      activeMatch: prev.activeMatch
        ? { ...prev.activeMatch, status: 'playing', pausedAt: null }
        : null,
    }))
    setScreen('play')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handlePauseMatch() {
    if (voluntaryRetryContext) {
      setVoluntaryRetryContext(null)
      setVoluntaryDraft(null)
      setVoluntaryResult(null)
      resetTempSelections()
      setScreen('raiox')
      return
    }
    setStore((prev) => ({
      ...prev,
      activeMatch: prev.activeMatch
        ? { ...prev.activeMatch, status: 'paused', pausedAt: Date.now() }
        : null,
    }))
    resetTempSelections()
    setScreen('hub')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function updateDraft(updater) {
    if (!currentChallenge || currentConfirmedResult) return
    const nextDraft = typeof updater === 'function' ? updater(currentDraft) : updater
    if (voluntaryRetryContext) {
      setVoluntaryDraft(nextDraft)
      return
    }
    setStore((prev) => {
      if (!prev.activeMatch) return prev
      return {
        ...prev,
        activeMatch: {
          ...prev.activeMatch,
          drafts: {
            ...prev.activeMatch.drafts,
            [currentChallenge.id]: nextDraft,
          },
        },
      }
    })
  }

  // ---- Interações: MATCH (toque item -> toque correspondente + drag opcional) ----
  function handleSelectMatchLeft(leftId) {
    if (currentConfirmedResult) return
    setSelectedLeftId((prev) => (prev === leftId ? null : leftId))
  }

  function handleConnectMatchRight(rightId, explicitLeftId = null) {
    if (currentConfirmedResult) return
    const leftId = explicitLeftId || selectedLeftId
    if (!leftId) return
    updateDraft((draft) => {
      const prevPairings = { ...(draft.pairings || {}) }
      // Remove eventual vínculo antigo apontando para o mesmo rightId
      for (const key of Object.keys(prevPairings)) {
        if (prevPairings[key] === rightId) {
          delete prevPairings[key]
        }
      }
      prevPairings[leftId] = rightId
      return { ...draft, pairings: prevPairings }
    })
    setSelectedLeftId(null)
  }

  function handleClearMatchPair(leftId) {
    if (currentConfirmedResult) return
    updateDraft((draft) => {
      const prevPairings = { ...(draft.pairings || {}) }
      delete prevPairings[leftId]
      return { ...draft, pairings: prevPairings }
    })
    setSelectedLeftId(leftId)
  }

  // ---- Interações: CLASSIFY (toque cartão -> toque categoria + drag opcional) ----
  function handleSelectClassifyItem(itemId) {
    if (currentConfirmedResult) return
    setSelectedClassifyItemId((prev) => (prev === itemId ? null : itemId))
  }

  function handleAssignToBucket(bucketId, explicitItemId = null) {
    if (currentConfirmedResult) return
    const itemId = explicitItemId || selectedClassifyItemId
    if (!itemId) return
    updateDraft((draft) => ({
      ...draft,
      assignments: {
        ...(draft.assignments || {}),
        [itemId]: bucketId,
      },
    }))
    setSelectedClassifyItemId(null)
  }

  function handleRemoveFromBucket(itemId) {
    if (currentConfirmedResult) return
    updateDraft((draft) => {
      const next = { ...(draft.assignments || {}) }
      delete next[itemId]
      return { ...draft, assignments: next }
    })
    setSelectedClassifyItemId(itemId)
  }

  // ---- Interações: ORDER (botões Subir/Descer + teclado + drag opcional) ----
  function handleMoveOrderStep(index, direction) {
    if (currentConfirmedResult) return
    const list = [...(currentDraft.orderedIds || [])]
    const targetIdx = index + direction
    if (targetIdx < 0 || targetIdx >= list.length) return
    ;[list[index], list[targetIdx]] = [list[targetIdx], list[index]]
    updateDraft({ ...currentDraft, orderedIds: list })
  }

  function handleDropOrderStep(fromId, toIndex) {
    if (currentConfirmedResult || !fromId) return
    const list = [...(currentDraft.orderedIds || [])]
    const fromIndex = list.indexOf(fromId)
    if (fromIndex < 0 || fromIndex === toIndex) return
    list.splice(fromIndex, 1)
    list.splice(toIndex, 0, fromId)
    updateDraft({ ...currentDraft, orderedIds: list })
  }

  // ---- Interações: JUDGE (Verdadeira/Falsa + justificativa) ----
  function handleSelectVerdict(verdict) {
    if (currentConfirmedResult) return
    updateDraft({ ...currentDraft, verdict })
  }

  function handleSelectJustification(justificationId) {
    if (currentConfirmedResult) return
    updateDraft({ ...currentDraft, justificationId })
  }

  // ---- Verifica se pode confirmar ----
  const canConfirm = useMemo(() => {
    if (!currentChallenge || currentConfirmedResult) return false
    if (currentChallenge.type === 'match') {
      const count = Object.keys(currentDraft.pairings || {}).length
      return count === currentChallenge.pairs.length
    }
    if (currentChallenge.type === 'classify') {
      const count = Object.keys(currentDraft.assignments || {}).length
      return count === currentChallenge.items.length
    }
    if (currentChallenge.type === 'order') {
      return (currentDraft.orderedIds || []).length === currentChallenge.steps.length
    }
    if (currentChallenge.type === 'judge') {
      return Boolean(currentDraft.verdict && currentDraft.justificationId)
    }
    return false
  }, [currentChallenge, currentDraft, currentConfirmedResult])

  function handleConfirmAnswer() {
    if (!currentChallenge || !canConfirm) return
    const evaluation = evaluateChallengeSubmission(currentChallenge, currentDraft)
    if (!evaluation) return

    resetTempSelections()

    // Caso 1: Tentativa voluntária a partir do Raio-X (salva SEPARADO da 1ª tentativa!)
    if (voluntaryRetryContext) {
      setVoluntaryResult(evaluation)
      const targetMatchId = voluntaryRetryContext.matchId
      setStore((prev) => {
        const updateTarget = (m) => {
          if (!m || m.matchId !== targetMatchId) return m
          const existing = Array.isArray(m.retryResults?.[currentChallenge.id])
            ? m.retryResults[currentChallenge.id]
            : []
          return {
            ...m,
            retryResults: {
              ...(m.retryResults || {}),
              [currentChallenge.id]: [...existing, evaluation],
            },
          }
        }
        return {
          ...prev,
          activeMatch: updateTarget(prev.activeMatch),
          lastCompletedMatch: updateTarget(prev.lastCompletedMatch),
          completedMatches: (prev.completedMatches || []).map(updateTarget),
        }
      })
      return
    }

    // Caso 2: Primeira tentativa oficial na partida (sem gerar repetições automáticas!)
    setStore((prev) => {
      if (!prev.activeMatch) return prev
      const alreadyRecorded = Boolean(prev.activeMatch.firstAttemptResults?.[currentChallenge.id])
      const nextFirstResults = alreadyRecorded
        ? prev.activeMatch.firstAttemptResults
        : {
            ...prev.activeMatch.firstAttemptResults,
            [currentChallenge.id]: evaluation,
          }
      return {
        ...prev,
        activeMatch: {
          ...prev.activeMatch,
          firstAttemptResults: nextFirstResults,
        },
      }
    })
  }

  function handleAdvanceAfterFeedback() {
    resetTempSelections()
    if (voluntaryRetryContext) {
      const nextRetryIdx = voluntaryRetryContext.index + 1
      if (nextRetryIdx < voluntaryRetryContext.challengeIds.length) {
        const nextId = voluntaryRetryContext.challengeIds[nextRetryIdx]
        const nextCh = getChallengeById(nextId)
        const nextLayout = voluntaryRetryContext.layouts[nextId]
        setVoluntaryRetryContext({
          ...voluntaryRetryContext,
          index: nextRetryIdx,
        })
        setVoluntaryDraft(
          nextCh?.type === 'order' ? { orderedIds: nextLayout?.initialOrder || [] } : {},
        )
        setVoluntaryResult(null)
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }
      setVoluntaryRetryContext(null)
      setVoluntaryDraft(null)
      setVoluntaryResult(null)
      setScreen('raiox')
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    if (!activeMatch) return
    const nextIdx = activeMatch.currentIndex + 1
    if (nextIdx < activeMatch.challengeIds.length) {
      setStore((prev) => ({
        ...prev,
        activeMatch: prev.activeMatch
          ? { ...prev.activeMatch, currentIndex: nextIdx }
          : null,
      }))
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    // Partida finalizada! Salvar snapshot concluído e abrir Raio-X da partida
    const completedMatch = {
      ...activeMatch,
      status: 'completed',
      completedAt: Date.now(),
    }
    setStore((prev) => {
      const prevHistory = Array.isArray(prev.completedMatches)
        ? prev.completedMatches.filter((m) => m.matchId !== completedMatch.matchId)
        : []
      return {
        ...prev,
        activeMatch: completedMatch,
        lastCompletedMatch: completedMatch,
        completedMatches: [completedMatch, ...prevHistory].slice(0, 10),
      }
    })
    setExpandedRaioXId(null)
    setShowAllRaioX(false)
    setScreen('raiox')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleStartVoluntaryRetryQueue(challengeIds) {
    if (!matchForRaioX || !Array.isArray(challengeIds) || !challengeIds.length) return
    const validIds = challengeIds.filter((id) => Boolean(getChallengeById(id)))
    if (!validIds.length) return
    const layouts = {}
    for (const id of validIds) {
      const ch = getChallengeById(id)
      if (ch) layouts[id] = buildChallengeLayout(ch)
    }
    const firstCh = getChallengeById(validIds[0])
    setVoluntaryRetryContext({
      matchId: matchForRaioX.matchId,
      challengeIds: validIds,
      index: 0,
      layouts,
    })
    setVoluntaryDraft(
      firstCh?.type === 'order' ? { orderedIds: layouts[validIds[0]].initialOrder } : {},
    )
    setVoluntaryResult(null)
    resetTempSelections()
    setScreen('play')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleStartVoluntaryRetry(challengeId) {
    handleStartVoluntaryRetryQueue([challengeId])
  }

  // ============================================================================
  // MODAL DE AMPLIAÇÃO DE IMAGEM DA APOSTILA
  // ============================================================================
  function renderZoomModal() {
    if (!zoomedImage) return null
    return (
      <div
        className="brom-zoom-backdrop"
        role="dialog"
        aria-modal="true"
        aria-label={zoomedImage.legenda}
        data-testid="brom-image-zoom-modal"
        onClick={() => setZoomedImage(null)}
      >
        <div className="brom-zoom-content" onClick={(e) => e.stopPropagation()}>
          <div className="brom-zoom-header">
            <span>{zoomedImage.legenda}</span>
            <button
              type="button"
              className="brom-btn brom-btn-ghost"
              data-testid="btn-fechar-zoom-jogo"
              onClick={() => setZoomedImage(null)}
            >
              ✕ Fechar
            </button>
          </div>
          <img
            src={zoomedImage.src}
            alt={zoomedImage.alt}
            className="brom-zoom-img"
          />
        </div>
      </div>
    )
  }

  // ============================================================================
  // TELA 1: HUB DO JOGO (FASES, PAUSA/RETOMADA E TRANSPARÊNCIA)
  // ============================================================================
  if (screen === 'hub') {
    const hasInProgressMatch =
      activeMatch && (activeMatch.status === 'playing' || activeMatch.status === 'paused')
    const answeredCount = hasInProgressMatch
      ? Object.keys(activeMatch.firstAttemptResults || {}).length
      : 0
    const totalActiveCount = hasInProgressMatch ? activeMatch.challengeIds.length : 0

    return (
      <section className="brom-game-shell" data-testid="bromatologia-game-hub">
        <div className="brom-topbar">
          <button
            type="button"
            className="brom-btn brom-btn-ghost"
            data-testid="btn-voltar-apostilas"
            onClick={onExitToApostilas}
          >
            ← Voltar às apostilas
          </button>

          <button
            type="button"
            className={`brom-timer-toggle ${timerEnabled ? 'active' : ''}`}
            data-testid="btn-toggle-cronometro"
            aria-pressed={timerEnabled}
            onClick={handleToggleTimer}
          >
            ⏱ Cronômetro: {timerEnabled ? 'Ligado' : 'Opcional (Desligado)'}
          </button>
        </div>

        <header className="brom-hero-card">
          <div className="brom-hero-eyebrow">
            Biomedicina · 2º período · Bromatologia e Tecnologia de Alimentos
          </div>
          <h2 className="brom-hero-title">🎮 Jogo Educativo — Preparação para a Prova</h2>
          <p className="brom-hero-desc">
            Treine os cinco assuntos da prova com atividades práticas de{' '}
            <strong>associação</strong>, <strong>classificação</strong>,{' '}
            <strong>ordenação de protocolos</strong> e <strong>julgamento fundamentado</strong>.
            Sem repetições automáticas após erros: ao final, consulte seu{' '}
            <strong>Raio-X da partida</strong> com explicações e páginas das apostilas.
          </p>

          <div className="brom-hero-actions">
            {hasInProgressMatch ? (
              <>
                <button
                  type="button"
                  className="brom-btn brom-btn-primary"
                  data-testid="btn-continuar-partida"
                  onClick={handleResumeMatch}
                >
                  ▶ Continuar partida ({answeredCount}/{totalActiveCount} concluídos)
                </button>
                <button
                  type="button"
                  className="brom-btn brom-btn-secondary"
                  data-testid="btn-nova-partida"
                  onClick={() => handleStartMatch(null)}
                >
                  🔄 Começar nova partida (embaralhar)
                </button>
              </>
            ) : (
              <button
                type="button"
                className="brom-btn brom-btn-primary"
                data-testid="btn-iniciar-jogo-completo"
                onClick={() => handleStartMatch(null)}
              >
                🚀 Iniciar jornada completa (5 fases · {GAME_CHALLENGES.length} desafios)
              </button>
            )}

            {store.lastCompletedMatch ? (
              <button
                type="button"
                className="brom-btn brom-btn-outline"
                data-testid="btn-ver-ultimo-raiox"
                onClick={() => {
                  setExpandedRaioXId(null)
                  setScreen('raiox')
                }}
              >
                📊 Ver último Raio-X da partida
              </button>
            ) : null}
          </div>
        </header>

        <div className="brom-section-header">
          <h3>Mapa das 5 Fases</h3>
          <span className="brom-section-sub">
            Jogue a jornada completa ou escolha uma fase específica para treinar
          </span>
        </div>

        <div className="brom-phases-grid" data-testid="brom-phases-list">
          {GAME_PHASES.map((phase) => {
            const phaseChallenges = getChallengesByPhase(phase.id)
            const completedInActive = hasInProgressMatch
              ? phaseChallenges.filter((c) => Boolean(activeMatch.firstAttemptResults?.[c.id]))
                  .length
              : 0
            return (
              <article
                key={phase.id}
                className="brom-phase-card"
                style={{ '--phase-accent': phase.cor }}
                data-testid={`card-fase-${phase.id}`}
              >
                <div className="brom-phase-top">
                  <span className="brom-phase-icon" aria-hidden="true">
                    {phase.icone}
                  </span>
                  <div className="brom-phase-meta">
                    <span className="brom-phase-num">Fase {phase.numero}</span>
                    <h4 className="brom-phase-title">{phase.titulo}</h4>
                  </div>
                </div>
                <p className="brom-phase-sub">{phase.subtitulo}</p>
                <div className="brom-phase-footer">
                  <span className="brom-phase-count">
                    {phaseChallenges.length} desafios
                    {completedInActive > 0 ? ` · ${completedInActive} feitos` : ''}
                  </span>
                  <button
                    type="button"
                    className="brom-btn brom-btn-small"
                    data-testid={`btn-jogar-${phase.id}`}
                    onClick={() => handleStartMatch(phase.id)}
                  >
                    Jogar fase →
                  </button>
                </div>
              </article>
            )
          })}
        </div>

        <div className="brom-gaps-box">
          <button
            type="button"
            className="brom-gaps-toggle"
            data-testid="btn-toggle-lacunas"
            aria-expanded={showGapsNotice}
            onClick={() => setShowGapsNotice((v) => !v)}
          >
            <span>
              ℹ️ Transparência das fontes: conteúdos sem protocolo detalhado nas apostilas (
              {CONTENT_GAPS_NOTICE.length})
            </span>
            <span>{showGapsNotice ? '▲' : '▼'}</span>
          </button>
          {showGapsNotice ? (
            <div className="brom-gaps-content" data-testid="brom-gaps-details">
              <p>
                Todos os desafios foram conferidos nas apostilas disponíveis. Nenhum método,
                fórmula ou parâmetro ausente foi inventado:
              </p>
              <ul>
                {CONTENT_GAPS_NOTICE.map((gap) => (
                  <li key={gap.assunto}>
                    <strong>{gap.assunto}:</strong> {gap.detalhe}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>
    )
  }

  // ============================================================================
  // TELA 2: RAIO-X DA PARTIDA
  // ============================================================================
  if (screen === 'raiox' && raioX) {
    const scopeLabel =
      raioX.scope === 'all'
        ? 'Jornada completa (5 fases)'
        : getPhaseById(raioX.scope)?.titulo || 'Fase selecionada'

    return (
      <section className="brom-game-shell" data-testid="brom-raiox-view">
        <div className="brom-topbar">
          <button
            type="button"
            className="brom-btn brom-btn-ghost"
            data-testid="btn-raiox-voltar-apostilas"
            onClick={onExitToApostilas}
          >
            ← Voltar às apostilas
          </button>
          <button
            type="button"
            className="brom-btn brom-btn-ghost"
            data-testid="btn-raiox-voltar-fases"
            onClick={() => setScreen('hub')}
          >
            🗺️ Voltar às fases
          </button>
        </div>

        <header className="brom-raiox-header">
          <div className="brom-hero-eyebrow">Raio-X da partida · {scopeLabel}</div>
          <h2 className="brom-hero-title">📊 Raio-X da partida</h2>
          <div className="brom-raiox-meta">
            <span>Concluída em {formatDatePtBr(raioX.completedAt)}</span>
            {raioX.timerEnabled ? (
              <span>· Tempo registrado: {formatElapsed(raioX.elapsedSeconds)}</span>
            ) : null}
          </div>

          <div className="brom-counting-note" data-testid="brom-counting-unit-note">
            <strong>Unidade de contagem:</strong> cada atividade vale <strong>1 desafio</strong>{' '}
            (considerado sem erro quando todos os seus pares, grupos, etapas ou decisões estão
            corretos na <strong>1ª tentativa</strong>). Em atividades com vários itens/pares,
            exibimos também o total exato de <strong>itens acertados na 1ª tentativa</strong>.
            Eventuais novas tentativas voluntárias ficam separadas abaixo.
          </div>

          <div className="brom-kpi-grid">
            <div className="brom-kpi-card" data-testid="raiox-desafios-perfeitos">
              <span className="brom-kpi-label">Desafios sem erro (1ª tent.)</span>
              <strong className="brom-kpi-val">
                {raioX.perfectChallenges} / {raioX.totalChallenges}
              </strong>
              <span className="brom-kpi-sub">{raioX.challengePercent}% dos desafios</span>
            </div>
            <div className="brom-kpi-card brom-kpi-ok" data-testid="raiox-itens-acertos">
              <span className="brom-kpi-label">Acertos por item/par (1ª tent.)</span>
              <strong className="brom-kpi-val">
                {raioX.correctUnits} / {raioX.totalUnits}
              </strong>
              <span className="brom-kpi-sub">{raioX.unitPercent}% de precisão</span>
            </div>
            <div className="brom-kpi-card brom-kpi-err" data-testid="raiox-itens-erros">
              <span className="brom-kpi-label">Erros por item/par (1ª tent.)</span>
              <strong className="brom-kpi-val">{raioX.wrongUnits}</strong>
              <span className="brom-kpi-sub">
                {raioX.challengesWithErrors}{' '}
                {raioX.challengesWithErrors === 1 ? 'atividade' : 'atividades'} para revisar
              </span>
            </div>
          </div>

          <div className="brom-hero-actions">
            {raioX.reviewItems.length > 0 ? (
              <button
                type="button"
                className="brom-btn brom-btn-primary"
                data-testid="btn-refazer-so-erros"
                onClick={() =>
                  handleStartVoluntaryRetryQueue(raioX.reviewItems.map((item) => item.challenge.id))
                }
              >
                🔁 Refazer só o que errei ({raioX.reviewItems.length})
              </button>
            ) : null}
            <button
              type="button"
              className={`brom-btn ${raioX.reviewItems.length > 0 ? 'brom-btn-secondary' : 'brom-btn-primary'}`}
              data-testid="btn-jogar-novamente"
              onClick={() => handleStartMatch(raioX.scope === 'all' ? null : raioX.scope)}
            >
              🎮 Jogar novamente (embaralhar itens)
            </button>
            <button
              type="button"
              className="brom-btn brom-btn-outline"
              onClick={() => setScreen('hub')}
            >
              Escolher outra fase
            </button>
          </div>
        </header>

        {/* Desempenho por assunto da prova */}
        <section className="brom-raiox-section" data-testid="raiox-desempenho-assuntos">
          <h3>Desempenho por assunto da prova (1ª tentativa)</h3>
          <div className="brom-topic-bars">
            {raioX.byTopic.map((topic) => (
              <div key={topic.id} className="brom-topic-row">
                <div className="brom-topic-row-head">
                  <div>
                    <strong>{topic.nome}</strong>
                    <span className="brom-topic-desc"> — {topic.descricao}</span>
                  </div>
                  <span className="brom-topic-stat">
                    {topic.correctUnits}/{topic.totalUnits} itens ({topic.unitPercent}%)
                  </span>
                </div>
                <div className="brom-progress-track">
                  <div
                    className="brom-progress-fill"
                    style={{
                      width: `${topic.unitPercent}%`,
                      background:
                        topic.unitPercent >= 80
                          ? '#2dd4bf'
                          : topic.unitPercent >= 50
                            ? '#fbbf24'
                            : '#f87171',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Atividades que precisam ser revistas */}
        <section className="brom-raiox-section" data-testid="raiox-revisao-lista">
          <h3>
            Atividades para revisar ({raioX.reviewItems.length})
          </h3>
          {raioX.reviewItems.length === 0 ? (
            <div className="brom-empty-ok">
              🎉 Parabéns! Você acertou 100% dos itens na primeira tentativa desta partida.
            </div>
          ) : (
            <div className="brom-review-list">
              {raioX.reviewItems.map(({ challenge, result }) => {
                const phase = getPhaseById(challenge.phaseId)
                const isOpen = expandedRaioXId === challenge.id
                return (
                  <article key={challenge.id} className="brom-review-card">
                    <div className="brom-review-card-top">
                      <div>
                        <span className="brom-review-badge">
                          {phase?.icone} Fase {phase?.numero} · {getExamTopicById(challenge.topicId)?.nome}
                        </span>
                        <h4>{challenge.titulo}</h4>
                        <div className="brom-review-score">
                          1ª tentativa: <strong>{result.correctUnits}</strong> de{' '}
                          <strong>{result.totalUnits}</strong> itens corretos ({result.wrongUnits}{' '}
                          {result.wrongUnits === 1 ? 'erro' : 'erros'})
                        </div>
                      </div>
                      <div className="brom-review-actions">
                        <button
                          type="button"
                          className="brom-btn brom-btn-small"
                          data-testid={`btn-explicacao-raiox-${challenge.id}`}
                          onClick={() => setExpandedRaioXId(isOpen ? null : challenge.id)}
                        >
                          {isOpen ? 'Ocultar explicação' : 'Ver explicação e fonte'}
                        </button>
                        <button
                          type="button"
                          className="brom-btn brom-btn-outline brom-btn-small"
                          data-testid={`btn-refazer-voluntario-${challenge.id}`}
                          onClick={() => handleStartVoluntaryRetry(challenge.id)}
                        >
                          🔁 Refazer voluntariamente
                        </button>
                      </div>
                    </div>

                    {isOpen ? (
                      <div className="brom-review-detail" data-testid={`detalhe-raiox-${challenge.id}`}>
                        <ul className="brom-feedback-list">
                          {result.details.map((d) => (
                            <li
                              key={d.unitId}
                              className={`brom-feedback-item ${d.isCorrect ? 'ok' : 'err'}`}
                            >
                              <div className="brom-feedback-item-head">
                                <span>{d.isCorrect ? '✓' : '✕'}</span>
                                <strong>{d.label}</strong>
                              </div>
                              {!d.isCorrect ? (
                                <div className="brom-feedback-diff">
                                  <span className="brom-diff-wrong">Sua escolha: {d.chosenText}</span>
                                  <span className="brom-diff-right">Correta: {d.correctText}</span>
                                </div>
                              ) : (
                                <div className="brom-feedback-diff">
                                  <span className="brom-diff-right">Correta: {d.correctText}</span>
                                </div>
                              )}
                              <p className="brom-feedback-exp">{d.explicacao}</p>
                            </li>
                          ))}
                        </ul>

                        <div className="brom-ref-box">
                          <strong>📚 Fonte na apostila:</strong> {challenge.referencia.apostila} —{' '}
                          <em>{challenge.referencia.local}</em>
                          <p>{challenge.referencia.trecho}</p>
                        </div>
                      </div>
                    ) : null}
                  </article>
                )
              })}
            </div>
          )}
        </section>

        {/* Novas tentativas voluntárias (separadas do resultado inicial) */}
        {raioX.voluntaryRetries.length > 0 ? (
          <section className="brom-raiox-section" data-testid="raiox-tentativas-voluntarias">
            <h3>Novas tentativas voluntárias (separadas da 1ª tentativa)</h3>
            <p className="brom-section-sub">
              O resultado inicial acima permanece intacto. Abaixo estão suas revisões voluntárias:
            </p>
            <div className="brom-retry-list">
              {raioX.voluntaryRetries.map(({ challenge, firstResult, retries }) => {
                const latest = retries[retries.length - 1]
                return (
                  <div key={challenge.id} className="brom-retry-row">
                    <strong>{challenge.titulo}</strong>
                    <span>
                      1ª tentativa: {firstResult?.correctUnits}/{firstResult?.totalUnits} → Última
                      revisão voluntária ({retries.length}ª):{' '}
                      <strong>
                        {latest.correctUnits}/{latest.totalUnits}
                      </strong>
                    </span>
                  </div>
                )
              })}
            </div>
          </section>
        ) : null}

        {/* Acesso completo às explicações e fontes de todas as atividades */}
        <section className="brom-raiox-section">
          <button
            type="button"
            className="brom-gaps-toggle"
            data-testid="btn-toggle-todas-atividades"
            aria-expanded={showAllRaioX}
            onClick={() => setShowAllRaioX((v) => !v)}
          >
            <span>
              📖 Consultar explicações e referências de todas as atividades (
              {raioX.allChallengeSummaries.length})
            </span>
            <span>{showAllRaioX ? '▲' : '▼'}</span>
          </button>

          {showAllRaioX ? (
            <div className="brom-review-list" style={{ marginTop: 12 }}>
              {raioX.allChallengeSummaries.map(({ challenge, firstResult }) => (
                <article key={challenge.id} className="brom-review-card">
                  <div className="brom-review-card-top">
                    <div>
                      <h4>{challenge.titulo}</h4>
                      <div className="brom-review-score">
                        {firstResult
                          ? `1ª tentativa: ${firstResult.correctUnits}/${firstResult.totalUnits} itens corretos`
                          : 'Não respondida'}
                      </div>
                    </div>
                  </div>
                  <div className="brom-ref-box" style={{ marginTop: 10 }}>
                    <strong>📚 {challenge.referencia.apostila}</strong> ·{' '}
                    <em>{challenge.referencia.local}</em>
                    <p>{challenge.referencia.trecho}</p>
                  </div>
                </article>
              ))}
            </div>
          ) : null}
        </section>

        {renderZoomModal()}
      </section>
    )
  }

  // ============================================================================
  // TELA 3: JOGANDO UM DESAFIO (MATCH, CLASSIFY, ORDER, JUDGE)
  // ============================================================================
  if (!currentChallenge || !currentPhase || !currentLayout) {
    return (
      <section className="brom-game-shell">
        <button type="button" className="brom-btn brom-btn-primary" onClick={() => setScreen('hub')}>
          Voltar ao início do jogo
        </button>
      </section>
    )
  }

  const guide = MECHANIC_GUIDE[currentChallenge.type]
  const totalInMatch = voluntaryRetryContext
    ? voluntaryRetryContext.challengeIds.length
    : activeMatch.challengeIds.length
  const positionInMatch = voluntaryRetryContext
    ? voluntaryRetryContext.index + 1
    : activeMatch.currentIndex + 1
  const isLastChallenge = !voluntaryRetryContext && positionInMatch === totalInMatch
  const hasMoreVoluntaryRetries =
    Boolean(voluntaryRetryContext) && positionInMatch < totalInMatch

  // Item atualmente selecionado (para faixa fixa de apoio na tela durante associação/classificação)
  let floatingSelectionInfo = null
  if (!currentConfirmedResult) {
    if (currentChallenge.type === 'match' && selectedLeftId) {
      const pair = currentChallenge.pairs.find((p) => p.id === selectedLeftId)
      if (pair) {
        floatingSelectionInfo = {
          label: pair.left,
          hint: 'toque no correspondente abaixo',
          onCancel: () => setSelectedLeftId(null),
        }
      }
    } else if (currentChallenge.type === 'classify' && selectedClassifyItemId) {
      const item = currentChallenge.items.find((i) => i.id === selectedClassifyItemId)
      if (item) {
        floatingSelectionInfo = {
          label: item.label,
          hint: 'toque no grupo abaixo',
          onCancel: () => setSelectedClassifyItemId(null),
        }
      }
    }
  }

  // Mapeia cores/números para pares conectados na mecânica MATCH
  const matchPairings = currentDraft.pairings || {}
  const leftOrder = currentLayout.leftOrder || []
  const rightOrder = currentLayout.rightOrder || []
  const leftToIndex = {}
  const rightToLeft = {}
  leftOrder.forEach((lid, idx) => {
    leftToIndex[lid] = idx + 1
    if (matchPairings[lid]) {
      rightToLeft[matchPairings[lid]] = lid
    }
  })

  return (
    <section className="brom-game-shell" data-testid="brom-play-view">
      {/* Barra superior limpa */}
      <div className="brom-topbar">
        <div className="brom-topbar-left">
          <button
            type="button"
            className="brom-btn brom-btn-ghost"
            data-testid="btn-play-voltar-apostilas"
            onClick={onExitToApostilas}
          >
            ← Apostilas
          </button>
          <button
            type="button"
            className="brom-btn brom-btn-ghost"
            data-testid="btn-pausar-jogo"
            onClick={handlePauseMatch}
          >
            {voluntaryRetryContext ? '← Voltar ao Raio-X' : '⏸ Pausar'}
          </button>
        </div>

        <div className="brom-topbar-right">
          <button
            type="button"
            className={`brom-timer-toggle ${timerEnabled ? 'active' : ''}`}
            data-testid="btn-play-toggle-cronometro"
            aria-pressed={timerEnabled}
            onClick={handleToggleTimer}
          >
            ⏱ {timerEnabled ? formatElapsed(activeMatch?.elapsedSeconds || 0) : 'Cronômetro off'}
          </button>
        </div>
      </div>

      {/* Cabeçalho da fase + progresso */}
      <div className="brom-play-header" style={{ '--phase-accent': currentPhase.cor }}>
        <div className="brom-play-phase-row">
          <span className="brom-play-phase-pill" data-testid="brom-phase-badge">
            {currentPhase.icone} Fase {currentPhase.numero} — {currentPhase.titulo}
          </span>
          <span className="brom-play-step" data-testid="brom-step-counter">
            {voluntaryRetryContext
              ? `Revisão voluntária (${positionInMatch} de ${totalInMatch} · não altera 1ª tentativa)`
              : `Desafio ${positionInMatch} de ${totalInMatch}`}
          </span>
        </div>

        {!voluntaryRetryContext ? (
          <div className="brom-progress-track" aria-hidden="true">
            <div
              className="brom-progress-fill"
              style={{
                width: `${Math.round((positionInMatch / totalInMatch) * 100)}%`,
                background: currentPhase.cor,
              }}
            />
          </div>
        ) : null}

        {currentPhase.avisoLacuna ? (
          <div className="brom-inline-notice">
            ℹ️ {currentPhase.avisoLacuna}
          </div>
        ) : null}
      </div>

      {/* Card principal do desafio */}
      <article className="brom-challenge-card" data-testid={`challenge-${currentChallenge.id}`}>
        <div className="brom-challenge-meta">
          <span className="brom-mechanic-pill">{guide.label}</span>
          <span className="brom-topic-pill">
            {getExamTopicById(currentChallenge.topicId)?.nome}
          </span>
          <span className="brom-unit-pill">
            {getChallengeUnitCount(currentChallenge)}{' '}
            {currentChallenge.type === 'match'
              ? 'pares'
              : currentChallenge.type === 'classify'
                ? 'itens'
                : currentChallenge.type === 'order'
                  ? 'etapas'
                  : 'decisões'}
          </span>
        </div>

        <h2 className="brom-challenge-title">{currentChallenge.titulo}</h2>
        {currentChallenge.enunciado ? (
          <p className="brom-challenge-prompt">{currentChallenge.enunciado}</p>
        ) : null}

        {/* Instrução curta + exemplo de interação */}
        <div className="brom-guide-box" data-testid="brom-mechanic-guide">
          <div className="brom-guide-top">
            <span>
              <strong>Como jogar:</strong> {guide.instrucao}
            </span>
            <button
              type="button"
              className="brom-guide-btn"
              onClick={() => setShowGuideExample((v) => !v)}
            >
              {showGuideExample ? 'Ocultar exemplo' : 'Ver exemplo'}
            </button>
          </div>
          {showGuideExample ? <div className="brom-guide-example">{guide.exemplo}</div> : null}
        </div>

        {/* Figura original da apostila com toque para ampliar */}
        {currentChallenge.imagem ? (
          <figure className="brom-slide-figure" data-testid="brom-challenge-image-box">
            <button
              type="button"
              className="brom-slide-img-btn"
              data-testid="btn-ampliar-imagem-jogo"
              onClick={() => setZoomedImage(currentChallenge.imagem)}
            >
              <img
                src={currentChallenge.imagem.src}
                alt={currentChallenge.imagem.alt}
                className="brom-slide-img"
              />
              <span className="brom-slide-zoom-hint">🔍 Toque na figura para ampliar</span>
            </button>
            <figcaption className="brom-slide-caption">
              {currentChallenge.imagem.legenda}
            </figcaption>
          </figure>
        ) : null}

        {/* ====================================================================
            MECÂNICA 1: ASSOCIAÇÃO (MATCH) — TOQUE ITEM → TOQUE CORRESPONDENTE
           ==================================================================== */}
        {currentChallenge.type === 'match' ? (
          <div className="brom-match-container" data-testid="mechanic-match">
            {!currentConfirmedResult ? (
              <div className="brom-step-hint" aria-live="polite">
                {selectedLeftId
                  ? 'Passo 2: agora toque no cartão correspondente na lista de descrições.'
                  : 'Passo 1: toque em um item da primeira lista para selecioná-lo.'}
              </div>
            ) : null}

            <div className="brom-match-grid">
              <div className="brom-match-col" role="group" aria-label="Itens para associar">
                <div className="brom-col-label">1. Itens</div>
                {leftOrder.map((leftId, idx) => {
                  const pair = currentChallenge.pairs.find((p) => p.id === leftId)
                  if (!pair) return null
                  const isSelected = selectedLeftId === leftId
                  const connectedRightId = matchPairings[leftId]
                  const badgeColor = PAIR_COLORS[idx % PAIR_COLORS.length]
                  const feedbackDetail = currentConfirmedResult?.details?.find(
                    (d) => d.unitId === leftId,
                  )
                  return (
                    <div key={leftId} className="brom-match-item-wrap">
                      <button
                        type="button"
                        draggable={!currentConfirmedResult}
                        onDragStart={() => setDraggingId(leftId)}
                        onDragEnd={() => setDraggingId(null)}
                        disabled={Boolean(currentConfirmedResult)}
                        data-testid={`match-left-${leftId}`}
                        aria-pressed={isSelected}
                        className={`brom-card-btn ${isSelected ? 'selected' : ''} ${
                          connectedRightId ? 'linked' : ''
                        } ${
                          feedbackDetail
                            ? feedbackDetail.isCorrect
                              ? 'result-ok'
                              : 'result-err'
                            : ''
                        }`}
                        style={{ '--pair-color': badgeColor }}
                        onClick={() => handleSelectMatchLeft(leftId)}
                      >
                        <span
                          className="brom-pair-badge"
                          style={{ background: connectedRightId || isSelected ? badgeColor : '#1d444f' }}
                        >
                          {idx + 1}
                        </span>
                        <span className="brom-card-text">{pair.left}</span>
                      </button>
                      {connectedRightId && !currentConfirmedResult ? (
                        <button
                          type="button"
                          className="brom-unlink-btn"
                          aria-label={`Desfazer associação do item ${idx + 1}`}
                          onClick={() => handleClearMatchPair(leftId)}
                        >
                          ✕ Desfazer
                        </button>
                      ) : null}
                    </div>
                  )
                })}
              </div>

              <div className="brom-match-col" role="group" aria-label="Correspondentes">
                <div className="brom-col-label">2. Correspondentes</div>
                {rightOrder.map((rightId) => {
                  const pair = currentChallenge.pairs.find((p) => p.id === rightId)
                  if (!pair) return null
                  const linkedLeftId = rightToLeft[rightId]
                  const linkedNum = linkedLeftId ? leftToIndex[linkedLeftId] : null
                  const badgeColor = linkedNum
                    ? PAIR_COLORS[(linkedNum - 1) % PAIR_COLORS.length]
                    : '#1d444f'
                  const canReceive = Boolean(selectedLeftId && !currentConfirmedResult)
                  const feedbackDetail = linkedLeftId
                    ? currentConfirmedResult?.details?.find((d) => d.unitId === linkedLeftId)
                    : null
                  return (
                    <button
                      key={rightId}
                      type="button"
                      disabled={Boolean(currentConfirmedResult)}
                      data-testid={`match-right-${rightId}`}
                      onDragOver={(e) => {
                        if (!currentConfirmedResult) e.preventDefault()
                      }}
                      onDrop={(e) => {
                        e.preventDefault()
                        if (draggingId) {
                          handleConnectMatchRight(rightId, draggingId)
                          setDraggingId(null)
                        }
                      }}
                      className={`brom-card-btn brom-card-target ${canReceive ? 'ready' : ''} ${
                        linkedLeftId ? 'linked' : ''
                      } ${
                        feedbackDetail
                          ? feedbackDetail.isCorrect
                            ? 'result-ok'
                            : 'result-err'
                          : ''
                      }`}
                      style={{ '--pair-color': badgeColor }}
                      onClick={() => handleConnectMatchRight(rightId)}
                    >
                      <span
                        className="brom-pair-badge"
                        style={{ background: linkedNum ? badgeColor : '#12313b' }}
                      >
                        {linkedNum || '?'}
                      </span>
                      <span className="brom-card-text">{pair.right}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        ) : null}

        {/* ====================================================================
            MECÂNICA 2: CLASSIFICAÇÃO EM GRUPOS (CLASSIFY)
           ==================================================================== */}
        {currentChallenge.type === 'classify' ? (
          <div className="brom-classify-container" data-testid="mechanic-classify">
            {!currentConfirmedResult ? (
              <div className="brom-step-hint" aria-live="polite">
                {selectedClassifyItemId
                  ? 'Passo 2: toque no grupo abaixo para classificar o item selecionado.'
                  : 'Passo 1: toque em um cartão abaixo para selecioná-lo.'}
              </div>
            ) : null}

            {/* Bandeja de itens ainda não classificados */}
            <div className="brom-tray-box" role="group" aria-label="Itens para classificar">
              <div className="brom-col-label">Cartões disponíveis</div>
              <div className="brom-chip-list">
                {(currentLayout.itemOrder || []).map((itemId) => {
                  const item = currentChallenge.items.find((i) => i.id === itemId)
                  if (!item) return null
                  if (currentDraft.assignments?.[itemId]) return null
                  const isSel = selectedClassifyItemId === itemId
                  return (
                    <button
                      key={itemId}
                      type="button"
                      draggable={!currentConfirmedResult}
                      onDragStart={() => setDraggingId(itemId)}
                      onDragEnd={() => setDraggingId(null)}
                      disabled={Boolean(currentConfirmedResult)}
                      data-testid={`classify-item-${itemId}`}
                      aria-pressed={isSel}
                      className={`brom-chip-btn ${isSel ? 'selected' : ''}`}
                      onClick={() => handleSelectClassifyItem(itemId)}
                    >
                      {item.label}
                    </button>
                  )
                })}
                {Object.keys(currentDraft.assignments || {}).length ===
                currentChallenge.items.length ? (
                  <span className="brom-tray-done">Todos os cartões foram posicionados nos grupos.</span>
                ) : null}
              </div>
            </div>

            {/* Grupos (categorias) */}
            <div className="brom-buckets-grid">
              {currentChallenge.buckets.map((bucket) => {
                const placedItems = currentChallenge.items.filter(
                  (it) => currentDraft.assignments?.[it.id] === bucket.id,
                )
                const canDropHere = Boolean(selectedClassifyItemId && !currentConfirmedResult)
                return (
                  <div
                    key={bucket.id}
                    className={`brom-bucket-card ${canDropHere ? 'ready' : ''}`}
                    data-testid={`classify-bucket-${bucket.id}`}
                    onDragOver={(e) => {
                      if (!currentConfirmedResult) e.preventDefault()
                    }}
                    onDrop={(e) => {
                      e.preventDefault()
                      if (draggingId) {
                        handleAssignToBucket(bucket.id, draggingId)
                        setDraggingId(null)
                      }
                    }}
                  >
                    <button
                      type="button"
                      disabled={Boolean(currentConfirmedResult)}
                      className="brom-bucket-header-btn"
                      data-testid={`btn-bucket-${bucket.id}`}
                      onClick={() => handleAssignToBucket(bucket.id)}
                    >
                      <strong>{bucket.label}</strong>
                      <span>{bucket.descricao}</span>
                      {canDropHere ? (
                        <em className="brom-bucket-cta">+ Toque aqui para colocar neste grupo</em>
                      ) : null}
                    </button>

                    <div className="brom-bucket-items">
                      {placedItems.length === 0 ? (
                        <span className="brom-bucket-empty">Nenhum item neste grupo</span>
                      ) : (
                        placedItems.map((it) => {
                          const fb = currentConfirmedResult?.details?.find(
                            (d) => d.unitId === it.id,
                          )
                          return (
                            <button
                              key={it.id}
                              type="button"
                              disabled={Boolean(currentConfirmedResult)}
                              data-testid={`placed-item-${it.id}`}
                              className={`brom-placed-chip ${
                                fb ? (fb.isCorrect ? 'result-ok' : 'result-err') : ''
                              }`}
                              onClick={() => handleRemoveFromBucket(it.id)}
                            >
                              <span>{it.label}</span>
                              {!currentConfirmedResult ? (
                                <span aria-hidden="true" className="brom-placed-x">
                                  ✕
                                </span>
                              ) : (
                                <span>{fb?.isCorrect ? '✓' : '✕'}</span>
                              )}
                            </button>
                          )
                        })
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        ) : null}

        {/* ====================================================================
            MECÂNICA 3: ORDENAÇÃO DE ETAPAS (ORDER)
           ==================================================================== */}
        {currentChallenge.type === 'order' ? (
          <div className="brom-order-container" data-testid="mechanic-order">
            <ol className="brom-order-list">
              {(currentDraft.orderedIds || []).map((stepId, idx) => {
                const step = currentChallenge.steps.find((s) => s.id === stepId)
                if (!step) return null
                const expectedStep = currentChallenge.steps[idx]
                const isPosCorrect = currentConfirmedResult
                  ? expectedStep?.id === stepId
                  : null
                return (
                  <li
                    key={stepId}
                    draggable={!currentConfirmedResult}
                    onDragStart={() => setDraggingId(stepId)}
                    onDragEnd={() => setDraggingId(null)}
                    onDragOver={(e) => {
                      if (!currentConfirmedResult) e.preventDefault()
                    }}
                    onDrop={(e) => {
                      e.preventDefault()
                      if (draggingId) {
                        handleDropOrderStep(draggingId, idx)
                        setDraggingId(null)
                      }
                    }}
                    data-testid={`order-row-${stepId}`}
                    className={`brom-order-row ${
                      isPosCorrect === true
                        ? 'result-ok'
                        : isPosCorrect === false
                          ? 'result-err'
                          : ''
                    }`}
                  >
                    <span className="brom-order-num">{idx + 1}</span>
                    <span className="brom-order-text">{step.texto}</span>
                    {!currentConfirmedResult ? (
                      <div className="brom-order-controls">
                        <button
                          type="button"
                          className="brom-move-btn"
                          data-testid={`btn-up-${stepId}`}
                          disabled={idx === 0}
                          aria-label={`Subir etapa ${idx + 1}`}
                          onClick={() => handleMoveOrderStep(idx, -1)}
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          className="brom-move-btn"
                          data-testid={`btn-down-${stepId}`}
                          disabled={idx === (currentDraft.orderedIds || []).length - 1}
                          aria-label={`Descer etapa ${idx + 1}`}
                          onClick={() => handleMoveOrderStep(idx, 1)}
                        >
                          ↓
                        </button>
                      </div>
                    ) : (
                      <span className="brom-order-status">
                        {isPosCorrect ? '✓' : '✕'}
                      </span>
                    )}
                  </li>
                )
              })}
            </ol>
          </div>
        ) : null}

        {/* ====================================================================
            MECÂNICA 4: JULGAR AFIRMAÇÃO + ESCOLHER JUSTIFICATIVA (JUDGE)
           ==================================================================== */}
        {currentChallenge.type === 'judge' ? (
          <div className="brom-judge-container" data-testid="mechanic-judge">
            <blockquote className="brom-statement-box">
              {currentChallenge.afirmacao}
            </blockquote>

            <div className="brom-judge-step">
              <div className="brom-col-label">1. Esta afirmação é Verdadeira ou Falsa?</div>
              <div className="brom-verdict-row" role="group" aria-label="Julgamento da afirmação">
                {[
                  { id: 'verdadeira', label: '✓ Verdadeira' },
                  { id: 'falsa', label: '✕ Falsa' },
                ].map((opt) => {
                  const isSelected = currentDraft.verdict === opt.id
                  const isCorrectOpt = currentChallenge.gabaritoJulgamento === opt.id
                  let stateClass = ''
                  if (currentConfirmedResult) {
                    if (isCorrectOpt) stateClass = 'result-ok'
                    else if (isSelected && !isCorrectOpt) stateClass = 'result-err'
                  }
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={Boolean(currentConfirmedResult)}
                      data-testid={`btn-verdict-${opt.id}`}
                      aria-pressed={isSelected}
                      className={`brom-verdict-btn ${isSelected ? 'selected' : ''} ${stateClass}`}
                      onClick={() => handleSelectVerdict(opt.id)}
                    >
                      {opt.label}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="brom-judge-step">
              <div className="brom-col-label">
                2. Escolha a justificativa fundamentada na apostila:
              </div>
              <div className="brom-just-list" role="group" aria-label="Justificativas">
                {(currentLayout.justOrder || []).map((justId, idx) => {
                  const just = currentChallenge.justificativas.find((j) => j.id === justId)
                  if (!just) return null
                  const isSelected = currentDraft.justificationId === justId
                  let stateClass = ''
                  if (currentConfirmedResult) {
                    if (just.correta) stateClass = 'result-ok'
                    else if (isSelected && !just.correta) stateClass = 'result-err'
                  }
                  return (
                    <button
                      key={justId}
                      type="button"
                      disabled={Boolean(currentConfirmedResult)}
                      data-testid={`btn-just-${justId}`}
                      aria-pressed={isSelected}
                      className={`brom-card-btn ${isSelected ? 'selected' : ''} ${stateClass}`}
                      onClick={() => handleSelectJustification(justId)}
                    >
                      <span className="brom-pair-badge">{idx + 1}</span>
                      <span className="brom-card-text">{just.texto}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        ) : null}

        {/* Ação de confirmação (antes de corrigir) */}
        {!currentConfirmedResult ? (
          <div className="brom-confirm-bar">
            <button
              type="button"
              className="brom-btn brom-btn-primary brom-btn-full"
              data-testid="btn-confirmar-atividade"
              disabled={!canConfirm}
              onClick={handleConfirmAnswer}
            >
              Confirmar resposta
            </button>
          </div>
        ) : (
          /* Feedback detalhado pós-confirmação */
          <div className="brom-feedback-panel" data-testid="brom-feedback-panel">
            <div
              className={`brom-feedback-banner ${
                currentConfirmedResult.allCorrect ? 'ok' : 'partial'
              }`}
              data-testid="brom-feedback-summary"
            >
              <strong>
                {currentConfirmedResult.allCorrect
                  ? `✓ Excelente! Você acertou todos os ${currentConfirmedResult.totalUnits} itens.`
                  : `Você acertou ${currentConfirmedResult.correctUnits} de ${currentConfirmedResult.totalUnits} itens (${currentConfirmedResult.wrongUnits} ${
                      currentConfirmedResult.wrongUnits === 1 ? 'erro' : 'erros'
                    }).`}
              </strong>
              <span>
                {currentConfirmedResult.allCorrect
                  ? 'Confira a referência da apostila abaixo e avance quando estiver pronta.'
                  : 'Veja a explicação de cada erro e a resposta correta abaixo. Nenhuma repetição automática será criada.'}
              </span>
            </div>

            <ul className="brom-feedback-list">
              {currentConfirmedResult.details.map((d) => (
                <li
                  key={d.unitId}
                  className={`brom-feedback-item ${d.isCorrect ? 'ok' : 'err'}`}
                >
                  <div className="brom-feedback-item-head">
                    <span>{d.isCorrect ? '✓' : '✕'}</span>
                    <strong>{d.label}</strong>
                  </div>
                  {!d.isCorrect ? (
                    <div className="brom-feedback-diff">
                      <span className="brom-diff-wrong">Sua escolha: {d.chosenText}</span>
                      <span className="brom-diff-right">Resposta correta: {d.correctText}</span>
                    </div>
                  ) : (
                    <div className="brom-feedback-diff">
                      <span className="brom-diff-right">Correta: {d.correctText}</span>
                    </div>
                  )}
                  <p className="brom-feedback-exp">{d.explicacao}</p>
                </li>
              ))}
            </ul>

            <div className="brom-ref-box" data-testid="brom-feedback-reference">
              <div>
                <strong>📚 Fonte na apostila:</strong> {currentChallenge.referencia.apostila}
              </div>
              <div className="brom-ref-local">{currentChallenge.referencia.local}</div>
              <p>{currentChallenge.referencia.trecho}</p>
            </div>

            <div className="brom-confirm-bar">
              <button
                type="button"
                className="brom-btn brom-btn-primary brom-btn-full"
                data-testid="btn-proximo-desafio"
                onClick={handleAdvanceAfterFeedback}
              >
                {voluntaryRetryContext
                  ? hasMoreVoluntaryRetries
                    ? 'Próximo erro da revisão →'
                    : '← Voltar ao Raio-X da partida'
                  : isLastChallenge
                    ? '📊 Concluir e ver Raio-X da partida'
                    : 'Próximo desafio →'}
              </button>
            </div>
          </div>
        )}
      </article>

      {floatingSelectionInfo ? (
        <div
          className="brom-floating-selection"
          role="status"
          aria-live="polite"
          data-testid="brom-floating-selection-banner"
        >
          <div className="brom-floating-selection-text">
            <span className="brom-floating-selection-tag">Selecionado:</span>{' '}
            <strong>{floatingSelectionInfo.label}</strong>{' '}
            <span className="brom-floating-selection-hint">→ {floatingSelectionInfo.hint}</span>
          </div>
          <button
            type="button"
            className="brom-floating-cancel-btn"
            data-testid="btn-cancelar-selecao-fixa"
            onClick={floatingSelectionInfo.onCancel}
          >
            ✕
          </button>
        </div>
      ) : null}

      {renderZoomModal()}
    </section>
  )
}
