/** Protected edges at start/end of speech; POIs allowed in between when window exists. */
export function effectiveProtectedSec(totalSec, requestedEdgeSec) {
  if (totalSec <= 0) return 0
  const maxEdge = Math.floor(totalSec / 2) - 1
  if (maxEdge <= 0) return Math.min(requestedEdgeSec, Math.max(1, Math.floor(totalSec / 4)))
  return Math.min(requestedEdgeSec, maxEdge)
}

export function getTimerPhase(elapsedSec, totalSec, edgeSec) {
  if (totalSec <= 0 || elapsedSec >= totalSec) return 'over'
  const edge = effectiveProtectedSec(totalSec, edgeSec)
  const remaining = totalSec - elapsedSec
  const poiStart = edge
  const poiEnd = totalSec - edge

  if (remaining <= edge && remaining > 0) return 'final-minute'
  if (poiEnd > poiStart && elapsedSec >= poiStart && elapsedSec < poiEnd) return 'poi'
  return 'protected-start'
}

/** Returns boundary crossed when moving from prevElapsed to nextElapsed (exclusive upper). */
export function findCrossedBoundary(
  prevElapsed,
  nextElapsed,
  totalSec,
  edgeSec,
) {
  const edge = effectiveProtectedSec(totalSec, edgeSec)
  const poiStart = edge
  const poiEnd = totalSec - edge

  if (prevElapsed < totalSec && nextElapsed >= totalSec) return 'time-over'

  if (poiEnd > poiStart) {
    if (prevElapsed < poiStart && nextElapsed >= poiStart) return 'poi-open'
    if (prevElapsed < poiEnd && nextElapsed >= poiEnd && nextElapsed < totalSec) return 'poi-close'
  }

  return null
}
