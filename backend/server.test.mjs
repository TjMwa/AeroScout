import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { createApiServer } from './server.mjs'

let server
let baseUrl

before(async () => {
  server = createApiServer()
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  baseUrl = `http://127.0.0.1:${server.address().port}`
})

after(async () => {
  server.closeAllConnections()
  await new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve())
  })
})

test('operations snapshot identifies simulated data and disconnected aircraft', async () => {
  const response = await fetch(`${baseUrl}/api/operations`)
  const snapshot = await response.json()

  assert.equal(response.status, 200)
  assert.equal(snapshot.data.source, 'SIMULATION')
  assert.equal(snapshot.connection.status, 'No aircraft connected')
  assert.equal(snapshot.connection.commandsEnabled, false)
  assert.ok(snapshot.recentMissions.length >= 3)
})

test('mission endpoint stores a valid draft without creating a flight command', async () => {
  const response = await fetch(`${baseUrl}/api/missions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'East orchard check', field: 'East orchard' }),
  })
  const payload = await response.json()

  assert.equal(response.status, 201)
  assert.equal(payload.mission.status, 'Draft')
  assert.match(payload.message, /No aircraft command was sent/)
})

test('mission endpoint rejects invalid input and has no command route', async () => {
  const invalid = await fetch(`${baseUrl}/api/missions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: '', field: 'West plot' }),
  })
  const invalidPayload = await invalid.json()
  const commandRoute = await fetch(`${baseUrl}/api/commands`, { method: 'POST' })

  assert.equal(invalid.status, 400)
  assert.match(invalidPayload.error, /Mission name/)
  assert.equal(commandRoute.status, 404)
})
