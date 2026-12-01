import {
  GAME_CHALLENGES,
  GAME_EXAM_TOPICS,
  buildChallengeLayout,
  buildFullMatchLayouts,
  getChallengeUnitCount,
} from '../data/bromatologiaGameData'

export const BROMATOLOGIA_GAME_STORAGE_KEY = 'biomedicina.bromatologia_game.v1'

export function createEmptyGameStore() {
  return {
    version: 1,
    activeMatch: null,
    lastCompletedMatch: null,
    completedMatches: [],
    timerEnabled: false,
  }
}

export function loadBromatologiaGameStore() {
  try {
    const raw = window.localStorage.getItem(BROMATOLOGIA_GAME_STORAGE_KEY)
    if (!raw) return createEmptyGameStore()
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return createEmptyGameStore()
    return {
      version: 1,
      activeMatch: sanitizeMatch(parsed.activeMatch),
      lastCompletedMatch: sanitizeMatch(parsed.lastCompletedMatch),
      completedMatches: Array.isArray(parsed.completedMatches)
        ? parsed.completedMatches.map(sanitizeMatch).filter(Boolean).slice(0, 10)
        : [],
      timerEnabled: Boolean(parsed.timerEnabled),
    }
  } catch {
    return createEmptyGameStore()
  }
}

export function saveBromatologiaGameStore(store) {
  try {
    window.localStorage.setItem(BROMATOLOGIA_GAME_STORAGE_KEY, JSON.stringify(store))
  } catch {
    // Ignora quota/storage indisponível sem quebrar a interface
  }
}

function sanitizeMatch(match) {
  if (!match || typeof match !== 'object' || !Array.isArray(match.challengeIds)) {
    return null
  }
  const validIds = new Set(GAME_CHALLENGES.map((c) => c.id))
  const challengeIds = match.challengeIds.filter((id) => validIds.has(id))
  if (!challengeIds.length) return null

  const layouts = { ...(match.layouts || {}) }
  for (const id of challengeIds) {
    if (!layouts[id]) {
      const ch = GAME_CHALLENGES.find((c) => c.id === id)
      if (ch) layouts[id] = buildChallengeLayout(ch)
    }
  }

  return {
    ...match,
    challengeIds,
    layouts,
    currentIndex: Math.max(0, Math.min(Number(match.currentIndex) || 0, challengeIds.length - 1)),
    drafts: match.drafts && typeof match.drafts === 'object' ? match.drafts : {},
    firstAttemptResults:
      match.firstAttemptResults && typeof match.firstAttemptResults === 'object'
        ? match.firstAttemptResults
        : {},
    retryResults:
      match.retryResults && typeof match.retryResults === 'object' ? match.retryResults : {},
    elapsedSeconds: Math.max(0, Number(match.elapsedSeconds) || 0),
    status: match.status || 'playing',
  }
}

export function createNewGameMatch({ phaseId = null, timerEnabled = false } = {}) {
  const selectedChallenges = phaseId
    ? GAME_CHALLENGES.filter((c) => c.phaseId === phaseId)
    : GAME_CHALLENGES
  const layouts = buildFullMatchLayouts()
  return {
    matchId: `brom_game_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    scope: phaseId || 'all',
    challengeIds: selectedChallenges.map((c) => c.id),
    currentIndex: 0,
    layouts,
    drafts: {},
    firstAttemptResults: {},
    retryResults: {},
    timerEnabled: Boolean(timerEnabled),
    elapsedSeconds: 0,
    startedAt: Date.now(),
    pausedAt: null,
    completedAt: null,
    status: 'playing',
  }
}

/**
 * Avalia uma resposta do usuário para qualquer uma das 4 mecânicas
 * retornando acertos/erros por unidade (pares, itens, etapas ou decisões)
 * e os detalhes para feedback imediato e Raio-X.
 */
export function evaluateChallengeSubmission(challenge, answer) {
  if (!challenge) return null

  if (challenge.type === 'match') {
    const pairings = answer?.pairings || {} // { [leftId]: rightId }
    const details = challenge.pairs.map((pair) => {
      const chosenRightId = pairings[pair.id] || null
      const chosenPair = challenge.pairs.find((p) => p.id === chosenRightId) || null
      const isCorrect = chosenRightId === pair.id
      return {
        unitId: pair.id,
        label: pair.left,
        chosenText: chosenPair ? chosenPair.right : 'Não associado',
        correctText: pair.right,
        isCorrect,
        explicacao: pair.explicacao,
      }
    })
    const correctUnits = details.filter((d) => d.isCorrect).length
    const totalUnits = details.length
    return {
      challengeId: challenge.id,
      type: challenge.type,
      topicId: challenge.topicId,
      phaseId: challenge.phaseId,
      correctUnits,
      totalUnits,
      wrongUnits: totalUnits - correctUnits,
      allCorrect: correctUnits === totalUnits,
      details,
      answerSnapshot: { pairings },
      evaluatedAt: Date.now(),
    }
  }

  if (challenge.type === 'classify') {
    const assignments = answer?.assignments || {} // { [itemId]: bucketId }
    const details = challenge.items.map((item) => {
      const chosenBucketId = assignments[item.id] || null
      const chosenBucket = challenge.buckets.find((b) => b.id === chosenBucketId) || null
      const correctBucket = challenge.buckets.find((b) => b.id === item.bucketId) || null
      const isCorrect = chosenBucketId === item.bucketId
      return {
        unitId: item.id,
        label: item.label,
        chosenText: chosenBucket ? chosenBucket.label : 'Sem grupo',
        correctText: correctBucket ? correctBucket.label : '',
        isCorrect,
        explicacao: item.explicacao,
      }
    })
    const correctUnits = details.filter((d) => d.isCorrect).length
    const totalUnits = details.length
    return {
      challengeId: challenge.id,
      type: challenge.type,
      topicId: challenge.topicId,
      phaseId: challenge.phaseId,
      correctUnits,
      totalUnits,
      wrongUnits: totalUnits - correctUnits,
      allCorrect: correctUnits === totalUnits,
      details,
      answerSnapshot: { assignments },
      evaluatedAt: Date.now(),
    }
  }

  if (challenge.type === 'order') {
    const orderedIds = Array.isArray(answer?.orderedIds) ? answer.orderedIds : []
    const details = challenge.steps.map((expectedStep, expectedIdx) => {
      const actualIdAtPos = orderedIds[expectedIdx]
      const actualStepAtPos = challenge.steps.find((s) => s.id === actualIdAtPos) || null
      const isCorrect = actualIdAtPos === expectedStep.id
      return {
        unitId: expectedStep.id,
        label: `Posição ${expectedIdx + 1}`,
        chosenText: actualStepAtPos ? actualStepAtPos.texto : 'Não definido',
        correctText: expectedStep.texto,
        isCorrect,
        explicacao: expectedStep.explicacao,
      }
    })
    const correctUnits = details.filter((d) => d.isCorrect).length
    const totalUnits = details.length
    return {
      challengeId: challenge.id,
      type: challenge.type,
      topicId: challenge.topicId,
      phaseId: challenge.phaseId,
      correctUnits,
      totalUnits,
      wrongUnits: totalUnits - correctUnits,
      allCorrect: correctUnits === totalUnits,
      details,
      answerSnapshot: { orderedIds },
      evaluatedAt: Date.now(),
    }
  }

  if (challenge.type === 'judge') {
    const chosenVerdict = answer?.verdict || null // 'verdadeira' | 'falsa'
    const chosenJustId = answer?.justificationId || null
    const verdictCorrect = chosenVerdict === challenge.gabaritoJulgamento
    const correctJust = challenge.justificativas.find((j) => j.correta)
    const chosenJust = challenge.justificativas.find((j) => j.id === chosenJustId) || null
    const justCorrect = Boolean(chosenJust && chosenJust.correta)

    const details = [
      {
        unitId: 'verdict',
        label: 'Julgamento da afirmação',
        chosenText:
          chosenVerdict === 'verdadeira'
            ? 'Verdadeira'
            : chosenVerdict === 'falsa'
              ? 'Falsa'
              : 'Não selecionado',
        correctText: challenge.gabaritoJulgamento === 'verdadeira' ? 'Verdadeira' : 'Falsa',
        isCorrect: verdictCorrect,
        explicacao: verdictCorrect
          ? 'Você classificou corretamente a veracidade da afirmação.'
          : `A afirmação é ${challenge.gabaritoJulgamento === 'verdadeira' ? 'Verdadeira' : 'Falsa'} segundo a apostila.`,
      },
      {
        unitId: 'justification',
        label: 'Justificativa fundamentada',
        chosenText: chosenJust ? chosenJust.texto : 'Não selecionada',
        correctText: correctJust ? correctJust.texto : '',
        isCorrect: justCorrect,
        explicacao: chosenJust
          ? chosenJust.explicacao
          : correctJust?.explicacao || '',
      },
    ]

    const correctUnits = (verdictCorrect ? 1 : 0) + (justCorrect ? 1 : 0)
    const totalUnits = 2
    return {
      challengeId: challenge.id,
      type: challenge.type,
      topicId: challenge.topicId,
      phaseId: challenge.phaseId,
      correctUnits,
      totalUnits,
      wrongUnits: totalUnits - correctUnits,
      allCorrect: correctUnits === totalUnits,
      details,
      answerSnapshot: { verdict: chosenVerdict, justificationId: chosenJustId },
      evaluatedAt: Date.now(),
    }
  }

  return null
}

/**
 * Calcula o Raio-X completo da partida usando EXCLUSIVAMENTE os resultados
 * da primeira tentativa para as métricas principais, mantendo eventuais
 * novas tentativas voluntárias separadas.
 */
export function buildMatchRaioX(match) {
  if (!match) return null
  const challenges = match.challengeIds
    .map((id) => GAME_CHALLENGES.find((c) => c.id === id))
    .filter(Boolean)

  let totalChallenges = challenges.length
  let answeredChallenges = 0
  let perfectChallenges = 0
  let challengesWithErrors = 0

  let totalUnits = 0
  let correctUnits = 0
  let wrongUnits = 0

  const byTopicMap = new Map()
  for (const topic of GAME_EXAM_TOPICS) {
    byTopicMap.set(topic.id, {
      ...topic,
      totalChallenges: 0,
      perfectChallenges: 0,
      totalUnits: 0,
      correctUnits: 0,
    })
  }

  const reviewItems = []
  const allChallengeSummaries = []
  const voluntaryRetries = []

  for (const ch of challenges) {
    const firstRes = match.firstAttemptResults?.[ch.id] || null
    const retries = Array.isArray(match.retryResults?.[ch.id]) ? match.retryResults[ch.id] : []
    const expectedUnits = getChallengeUnitCount(ch)

    totalUnits += expectedUnits
    const topicBucket = byTopicMap.get(ch.topicId)
    if (topicBucket) {
      topicBucket.totalChallenges += 1
      topicBucket.totalUnits += expectedUnits
    }

    if (firstRes) {
      answeredChallenges += 1
      correctUnits += firstRes.correctUnits
      wrongUnits += firstRes.wrongUnits
      if (firstRes.allCorrect) {
        perfectChallenges += 1
      } else {
        challengesWithErrors += 1
        reviewItems.push({ challenge: ch, result: firstRes, retries })
      }
      if (topicBucket) {
        if (firstRes.allCorrect) topicBucket.perfectChallenges += 1
        topicBucket.correctUnits += firstRes.correctUnits
      }
    }

    if (retries.length > 0) {
      voluntaryRetries.push({
        challenge: ch,
        firstResult: firstRes,
        retries,
      })
    }

    allChallengeSummaries.push({
      challenge: ch,
      firstResult: firstRes,
      retries,
    })
  }

  const byTopic = Array.from(byTopicMap.values())
    .filter((t) => t.totalChallenges > 0)
    .map((t) => ({
      ...t,
      unitPercent: t.totalUnits > 0 ? Math.round((t.correctUnits / t.totalUnits) * 100) : 0,
      challengePercent:
        t.totalChallenges > 0 ? Math.round((t.perfectChallenges / t.totalChallenges) * 100) : 0,
    }))

  const unitPercent = totalUnits > 0 ? Math.round((correctUnits / totalUnits) * 100) : 0
  const challengePercent =
    totalChallenges > 0 ? Math.round((perfectChallenges / totalChallenges) * 100) : 0

  return {
    matchId: match.matchId,
    scope: match.scope,
    startedAt: match.startedAt,
    completedAt: match.completedAt || Date.now(),
    elapsedSeconds: match.elapsedSeconds || 0,
    timerEnabled: Boolean(match.timerEnabled),
    totalChallenges,
    answeredChallenges,
    perfectChallenges,
    challengesWithErrors,
    totalUnits,
    correctUnits,
    wrongUnits,
    unitPercent,
    challengePercent,
    byTopic,
    reviewItems,
    allChallengeSummaries,
    voluntaryRetries,
  }
}
