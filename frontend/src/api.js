async function request(path, options) {
  const response = await fetch(path, {
    ...options,
    headers: {
      ...(options?.body ? { 'Content-Type': 'application/json' } : {}),
      ...options?.headers,
    },
  })

  const payload = await response.json().catch(() => null)
  if (!response.ok) {
    throw new Error(payload?.error || `Request failed (${response.status}).`)
  }
  return payload
}

export function getOperations() {
  return request('/api/operations')
}

export function saveMissionDraft(mission) {
  return request('/api/missions', {
    method: 'POST',
    body: JSON.stringify(mission),
  })
}
