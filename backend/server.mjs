import { createServer } from 'node:http'
import { pathToFileURL } from 'node:url'

const BODY_LIMIT = 8_192

function respond(response, status, payload) {
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  })
  response.end(JSON.stringify(payload))
}

async function readJsonBody(request) {
  let body = ''
  for await (const chunk of request) {
    body += chunk
    if (Buffer.byteLength(body) > BODY_LIMIT) {
      const error = new Error('Request body is too large.')
      error.status = 413
      throw error
    }
  }

  try {
    return JSON.parse(body)
  } catch {
    const error = new Error('Request body must be valid JSON.')
    error.status = 400
    throw error
  }
}

export function validateMissionDraft(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return { error: 'Mission details must be an object.' }
  }

  const name = typeof value.name === 'string' ? value.name.trim() : ''
  const field = typeof value.field === 'string' ? value.field.trim() : ''
  if (name.length < 2 || name.length > 64) {
    return { error: 'Mission name must be between 2 and 64 characters.' }
  }
  if (field.length < 2 || field.length > 64) {
    return { error: 'Field name must be between 2 and 64 characters.' }
  }

  return { mission: { name, field } }
}

function createSnapshot(now, startedAt, drafts) {
  const elapsedSeconds = Math.max(0, Math.floor((now - startedAt) / 1_000))
  const telemetry = {
    batteryPercent: Math.max(54, 78 - Math.floor(elapsedSeconds / 120)),
    altitudeMeters: Math.round(42 + Math.sin(elapsedSeconds / 17) * 2),
    speedMetersPerSecond: Number((5.1 + Math.sin(elapsedSeconds / 9) * 0.3).toFixed(1)),
    linkQualityPercent: Math.round(95 - Math.abs(Math.sin(elapsedSeconds / 21)) * 6),
    missionProgressPercent: Math.min(87, 61 + Math.floor(elapsedSeconds / 90)),
    flightMode: 'Survey preview',
    localGrid: {
      x: 48 + Math.floor((elapsedSeconds / 4) % 18),
      y: 62 + Math.floor((elapsedSeconds / 11) % 12),
    },
  }

  const recentMissions = [
    {
      id: 'DEMO-042',
      name: 'South block / canopy check',
      field: 'South block',
      startedAt: new Date(now - 9 * 60_000).toISOString(),
      durationMinutes: 16,
      status: 'In progress',
    },
    {
      id: 'DEMO-041',
      name: 'North quarter / RGB pass',
      field: 'North quarter',
      startedAt: new Date(now - 4 * 60 * 60_000).toISOString(),
      durationMinutes: 21,
      status: 'Complete',
    },
    {
      id: 'DEMO-040',
      name: 'Orchard edge / repeat survey',
      field: 'East orchard',
      startedAt: new Date(now - 26 * 60 * 60_000).toISOString(),
      durationMinutes: 18,
      status: 'Complete',
    },
    {
      id: 'DEMO-039',
      name: 'West test plot / sample grid',
      field: 'West plot',
      startedAt: new Date(now - 50 * 60 * 60_000).toISOString(),
      durationMinutes: 14,
      status: 'Complete',
    },
    ...drafts,
  ].sort((a, b) => Date.parse(b.startedAt) - Date.parse(a.startedAt))

  return {
    data: {
      source: 'SIMULATION',
      generatedAt: new Date(now).toISOString(),
      note: 'Generated sample values; not aircraft telemetry or measured performance.',
    },
    connection: {
      status: 'No aircraft connected',
      gps: 'No GPS source',
      sensors: 'No sensor feed',
      commandsEnabled: false,
    },
    aircraft: {
      model: 'Aero Scout X',
      demoId: 'ASX-DEMO-014',
      loggedHours: '18.6',
      totalSorties: 42,
      batteryCycles: 18,
      serviceIntervalHours: 25,
      serviceDueHours: 6.4,
      specifications: {
        takeoffMass: '1.65 kg · concept target',
        endurance: '34 min · design target',
        coverage: '55 ha per battery · projection at 120 m / 70% overlap',
        groundSamplingDistance: '2.5 cm/px at 100 m · calculated target',
      },
    },
    telemetry,
    currentMission: {
      name: 'South block / canopy check',
      field: 'South block · illustrative field',
      startedAt: new Date(now - 9 * 60_000).toISOString(),
      elapsedMinutes: 9,
    },
    usage: {
      todayMinutes: 37,
      todaySorties: 2,
      weeklyHectares: 186,
    },
    batteryTrend: Array.from({ length: 12 }, (_, index) => ({
      timestamp: new Date(now - (11 - index) * 60_000).toISOString(),
      batteryPercent: Math.max(57, 91 - index * 1.15 - Math.sin((elapsedSeconds + index) / 4) * 0.8),
    })),
    recentMissions,
    postFlight: {
      missionName: 'North quarter / RGB pass',
      field: 'North quarter',
      completedAt: new Date(now - 4 * 60 * 60_000).toISOString(),
      checklist: [
        { label: 'Flight record received', note: 'Sample entry from the demo API.', state: 'complete' },
        { label: 'Airframe visual check', note: 'No inspection evidence is connected.', state: 'pending' },
        { label: 'Battery cycle recorded', note: 'Example value only; replace with pack data.', state: 'complete' },
        { label: 'Imagery reviewed', note: 'No imagery source or calibration feed is connected.', state: 'pending' },
      ],
    },
    maintenance: [
      {
        id: 'SERVICE-03',
        title: 'Inspect payload rails and fasteners',
        detail: 'Example reminder for the modular payload mount.',
        when: 'Due in 6.4 demo hours',
        state: 'planned',
      },
      {
        id: 'SERVICE-02',
        title: 'Review battery condition',
        detail: 'Mock entry; no measured cell or cycle data.',
        when: 'Previous sample record',
        state: 'logged',
      },
      {
        id: 'SERVICE-01',
        title: 'Check arm-saddle fit',
        detail: 'Concept serviceability item from the design brief.',
        when: 'Previous sample record',
        state: 'logged',
      },
    ],
  }
}

export function createApiServer({ now = Date.now } = {}) {
  const startedAt = now()
  const drafts = []

  return createServer(async (request, response) => {
    const url = new URL(request.url || '/', 'http://localhost')

    if (request.method === 'GET' && url.pathname === '/api/health') {
      respond(response, 200, { status: 'ok', mode: 'SIMULATION', aircraftConnected: false })
      return
    }

    if (request.method === 'GET' && url.pathname === '/api/operations') {
      respond(response, 200, createSnapshot(now(), startedAt, drafts))
      return
    }

    if (request.method === 'POST' && url.pathname === '/api/missions') {
      try {
        const validation = validateMissionDraft(await readJsonBody(request))
        if (validation.error) {
          respond(response, 400, { error: validation.error })
          return
        }

        const mission = {
          id: `DRAFT-${String(drafts.length + 1).padStart(3, '0')}`,
          ...validation.mission,
          startedAt: new Date(now()).toISOString(),
          durationMinutes: 0,
          status: 'Draft',
        }
        drafts.push(mission)
        respond(response, 201, { mission, message: 'Draft saved in demo memory. No aircraft command was sent.' })
      } catch (error) {
        const status = Number.isInteger(error?.status) ? error.status : 500
        if (status === 500) console.error('Mock operations API request failed:', error)
        respond(response, status, { error: status === 500 ? 'The demo API could not process this request.' : error.message })
      }
      return
    }

    if (url.pathname.startsWith('/api/')) {
      respond(response, 404, { error: 'No demo API route exists for this request.' })
      return
    }

    respond(response, 404, { error: 'Not found.' })
  })
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT || 3001)
  const server = createApiServer()
  server.listen(port, '127.0.0.1', () => {
    console.info(`Aero Scout mock API listening at http://127.0.0.1:${port}`)
    console.info('Simulation only: aircraft connection and flight commands are disabled.')
  })
}
