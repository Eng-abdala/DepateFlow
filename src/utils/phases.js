/** Protected opening time; the final protected minute is always fixed at 60 seconds. */
export function effectiveProtectedSec(totalSec, requestedEdgeSec) {
  if (totalSec <= 0) return 0
  const maxEdge = Math.floor(totalSec / 2) - 1
  if (maxEdge <= 0) return Math.min(requestedEdgeSec, Math.max(1, Math.floor(totalSec / 4)))
  return Math.min(requestedEdgeSec, maxEdge)
}

export function getTimerPhase(elapsedSec, totalSec, edgeSec, allowPois = true) {
  if (totalSec <= 0 || elapsedSec >= totalSec) return 'over'
  const edge = effectiveProtectedSec(totalSec, edgeSec)
  const remaining = totalSec - elapsedSec
  const finalSec = Math.min(60, Math.max(1, totalSec - 1))
  const poiStart = edge
  const poiEnd = totalSec - finalSec

  if (!allowPois) return remaining <= finalSec && remaining > 0 ? 'final-minute' : 'no-pois'
  if (remaining <= finalSec && remaining > 0) return 'final-minute'
  if (poiEnd > poiStart && elapsedSec >= poiStart && elapsedSec < poiEnd) return 'poi'
  return 'protected-start'
}

/** Returns boundary crossed when moving from prevElapsed to nextElapsed (exclusive upper). */
export function findCrossedBoundary(
  prevElapsed,
  nextElapsed,
  totalSec,
  edgeSec,
  allowPois = true,
) {
  const edge = effectiveProtectedSec(totalSec, edgeSec)
  const finalSec = Math.min(60, Math.max(1, totalSec - 1))
  const poiStart = edge
  const poiEnd = totalSec - finalSec

  if (prevElapsed < totalSec && nextElapsed >= totalSec) return 'time-over'

  if (!allowPois) {
    if (prevElapsed < poiEnd && nextElapsed >= poiEnd && nextElapsed < totalSec) {
      return 'final-minute'
    }
    return null
  }

  if (poiEnd > poiStart) {
    if (prevElapsed < poiStart && nextElapsed >= poiStart) return 'poi-open'
    if (prevElapsed < poiEnd && nextElapsed >= poiEnd && nextElapsed < totalSec) return 'poi-close'
  }

  return null
}
