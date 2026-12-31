import { useEffect, useState } from 'react'
import { getOperations, saveMissionDraft } from './api'

const pages = [
  { id: 'overview', label: 'Operations overview', icon: '◫' },
  { id: 'missions', label: 'Mission records', icon: '⌁' },
  { id: 'aircraft', label: 'Aircraft profile', icon: '◇' },
  { id: 'postflight', label: 'After a flight', icon: '↳' },
  { id: 'maintenance', label: 'Service log', icon: '⊙' },
]

function formatTime(value) {
  return new Intl.DateTimeFormat([], { hour: '2-digit', minute: '2-digit' }).format(new Date(value))
}

function formatDate(value) {
  return new Intl.DateTimeFormat([], { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(value))
}

function Metric({ label, value, note, accent = '' }) {
  return (
    <article className={`ops-metric ${accent}`}>
      <p>{label}</p>
      <strong>{value}</strong>
      <span>{note}</span>
    </article>
  )
}

function SectionTitle({ eyebrow, title, detail, action }) {
  return (
    <div className="ops-section-title">
      <div>
        <p className="ops-eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="ops-subtitle">{detail}</p>
      </div>
      {action}
    </div>
  )
}

function FieldMap({ telemetry }) {
  const markerX = 64 + telemetry.localGrid.x * 2.85
  const markerY = 38 + telemetry.localGrid.y * 1.65
  return (
    <div className="field-map-wrap">
      <svg className="field-map" viewBox="0 0 440 250" role="img" aria-labelledby="map-title map-desc">
        <title id="map-title">Illustrative survey grid</title>
        <desc id="map-desc">Schematic local grid and sample survey path. Not GPS or navigation data.</desc>
        <defs>
          <pattern id="ops-grid" width="22" height="22" patternUnits="userSpaceOnUse">
            <path d="M22 0H0V22" fill="none" stroke="#8fa9c8" strokeOpacity=".16" strokeWidth=".7" />
          </pattern>
        </defs>
        <rect width="440" height="250" rx="12" fill="#101f3e" />
        <rect width="440" height="250" rx="12" fill="url(#ops-grid)" />
        <path d="M54 43 353 34l35 170-299 9z" fill="#127b93" fillOpacity=".22" stroke="#18c6c2" strokeOpacity=".55" strokeWidth="1.5" />
        <g stroke="#18c6c2" strokeOpacity=".22" strokeDasharray="3 5">
          <path d="m81 51 24 164m28-165 24 164m29-165 24 164m29-165 24 164m29-165 24 164m29-165 24 164" />
          <path d="m66 81 301-9m-296 39 305-9m-298 39 305-9m-296 39 301-9" />
        </g>
        <path d="M82 57h268v29H82v29h268v29H82v29h268v27" fill="none" stroke="#fcae0c" strokeDasharray="5 5" strokeWidth="2" />
        <circle cx="82" cy="57" r="5" fill="#18c6c2" />
        <circle cx={markerX} cy={markerY} r="12" fill="#f56009" fillOpacity=".18" stroke="#f56009" />
        <circle cx={markerX} cy={markerY} r="4" fill="#ff9a54" />
        <text x="20" y="232" fill="#a4b1c2" fontSize="10">LOCAL GRID · ILLUSTRATIVE ONLY</text>
        <text x="300" y="24" fill="#a4b1c2" fontSize="9">NO GPS FIX</text>
      </svg>
      <div className="map-legend">
        <span><i className="legend-route" /> Sample survey path</span>
        <span><i className="legend-aircraft" /> Simulated position</span>
        <span>{telemetry.localGrid.x}, {telemetry.localGrid.y} grid units</span>
      </div>
    </div>
  )
}

function TrendChart({ samples }) {
  const width = 560
  const height = 150
  const points = samples.map((sample, index) => {
    const x = (index / Math.max(samples.length - 1, 1)) * width
    const y = 16 + (100 - sample.batteryPercent) * 1.05
    return `${x},${y}`
  }).join(' ')
  return (
    <div className="trend-chart">
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Simulated battery trend over recent samples">
        <path d={`M0 40H${width}M0 90H${width}M0 140H${width}`} stroke="#ffffff" strokeOpacity=".08" />
        <polyline points={points} fill="none" stroke="#18c6c2" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
        <circle cx={width} cy={points.split(' ').at(-1)?.split(',')[1]} r="4" fill="#f56009" />
      </svg>
      <div className="chart-labels"><span>Earlier</span><span>Now · simulated</span></div>
    </div>
  )
}

function MissionBars({ missions }) {
  const width = 560
  const height = 170
  const chartHeight = 118
  const chartBottom = 130
  const maximum = Math.max(...missions.map((mission) => mission.durationMinutes), 1)
  const barWidth = 46
  const gap = (width - barWidth * missions.length) / (missions.length + 1)

  return (
    <div className="bar-chart">
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Mission durations for recent sample sorties">
        <path d={`M0 40H${width}M0 85H${width}M0 ${chartBottom}H${width}`} stroke="#ffffff" strokeOpacity=".08" />
        {missions.map((mission, index) => {
          const barHeight = mission.durationMinutes === 0 ? 4 : (mission.durationMinutes / maximum) * chartHeight
          const x = gap + index * (barWidth + gap)
          const y = chartBottom - barHeight
          return (
            <g key={mission.id}>
              <rect x={x} y={y} width={barWidth} height={barHeight} rx="3" fill={index === 0 ? '#f56009' : '#18c6c2'} opacity={index === 0 ? 1 : .72} />
              <text x={x + barWidth / 2} y={chartBottom - barHeight - 7} fill="#dfe8e1" fontSize="10" textAnchor="middle">{mission.durationMinutes}m</text>
              <text x={x + barWidth / 2} y="158" fill="#82988e" fontSize="8" textAnchor="middle">{mission.id.replace('DEMO-', 'D')}</text>
            </g>
          )
        })}
      </svg>
      <div className="chart-labels"><span>Recent mission duration</span><span>Minutes · simulated</span></div>
    </div>
  )
}

function StatusTag({ children, tone = 'neutral' }) {
  return <span className={`status-tag ${tone}`}>{children}</span>
}

function OverviewPage({ snapshot, navigate }) {
  const { aircraft, telemetry, currentMission, recentMissions, usage, batteryTrend } = snapshot
  return (
    <>
      <SectionTitle
        eyebrow="Field operations"
        title="A clear view of every sortie."
        detail="Aircraft status, mission activity and follow-up records in one place."
      />
      <section className="current-mission">
        <div className="mission-orbit" aria-hidden="true"><span /><span /></div>
        <div className="current-mission-copy">
          <p className="ops-eyebrow">Current activity · simulated</p>
          <h2>{currentMission.name}</h2>
          <p>{currentMission.field} <span>·</span> Started {formatTime(currentMission.startedAt)}</p>
          <div className="mission-progress"><span style={{ width: `${telemetry.missionProgressPercent}%` }} /></div>
          <small>{telemetry.missionProgressPercent}% preview progress · no aircraft connected</small>
        </div>
        <div className="current-mission-data">
          <div><span>Mode</span><strong>{telemetry.flightMode}</strong></div>
          <div><span>Grid reference</span><strong>{telemetry.localGrid.x} / {telemetry.localGrid.y}</strong></div>
          <div><span>Elapsed</span><strong>{currentMission.elapsedMinutes} min</strong></div>
        </div>
      </section>

      <div className="ops-metrics">
        <Metric label="Battery estimate" value={`${telemetry.batteryPercent}%`} note="Sample value · simulated" accent="metric-lime" />
        <Metric label="Air time today" value={`${usage.todayMinutes} min`} note={`Across ${usage.todaySorties} sample sorties`} />
        <Metric label="Coverage logged" value={`${usage.weeklyHectares} ha`} note="Demo history · not measured" accent="metric-blue" />
        <Metric label="Next service check" value={`${aircraft.serviceDueHours} h`} note="Mock maintenance schedule" accent="metric-orange" />
      </div>

      <div className="ops-content-grid">
        <section className="ops-panel map-panel">
          <div className="panel-heading">
            <div><p className="ops-eyebrow">Survey context</p><h2>Field activity</h2></div>
            <StatusTag>Not a live map</StatusTag>
          </div>
          <FieldMap telemetry={telemetry} />
        </section>

        <section className="ops-panel trend-panel">
          <div className="panel-heading">
            <div><p className="ops-eyebrow">Power profile</p><h2>Battery trend</h2></div>
            <span className="panel-unit">%</span>
          </div>
          <TrendChart samples={batteryTrend} />
          <p className="panel-note">Generated sample values. Not a battery sensor feed.</p>
        </section>
      </div>

      <section className="ops-panel mission-chart-panel">
        <div className="panel-heading">
          <div><p className="ops-eyebrow">Sortie comparison</p><h2>Recent mission durations</h2></div>
          <StatusTag>Bar chart</StatusTag>
        </div>
        <MissionBars missions={recentMissions.slice(0, 5)} />
      </section>

      <section className="ops-panel recent-panel">
        <div className="panel-heading">
          <div><p className="ops-eyebrow">Usage record</p><h2>Recent missions</h2></div>
          <button className="quiet-button" onClick={() => navigate('missions')}>All mission records <span aria-hidden="true">↗</span></button>
        </div>
        <MissionTable missions={recentMissions.slice(0, 4)} />
      </section>
    </>
  )
}

function MissionTable({ missions }) {
  return (
    <div className="table-scroll">
      <table className="ops-table">
        <thead><tr><th>Mission</th><th>Field</th><th>Date</th><th>Time</th><th>Outcome</th></tr></thead>
        <tbody>
          {missions.map((mission) => (
            <tr key={mission.id}>
              <td><strong>{mission.name}</strong><small>{mission.id}</small></td>
              <td>{mission.field}</td>
              <td>{formatDate(mission.startedAt)}</td>
              <td>{mission.durationMinutes} min</td>
              <td><StatusTag tone={mission.status === 'In progress' ? 'warning' : 'good'}>{mission.status}</StatusTag></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function MissionsPage({ snapshot, onMissionSaved }) {
  const [name, setName] = useState('')
  const [field, setField] = useState('')
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)

  async function submit(event) {
    event.preventDefault()
    setMessage('')
    setSaving(true)
    try {
      const result = await saveMissionDraft({ name, field })
      onMissionSaved(result.mission)
      setName('')
      setField('')
      setMessage('Draft saved to the mock operations API. No aircraft command was sent.')
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Could not save this draft.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <SectionTitle eyebrow="Mission records" title="Plan, record, review." detail="A demonstration log for mission drafts and past usage. It is not connected to an aircraft." />
      <section className="ops-panel draft-panel">
        <div className="panel-heading">
          <div><p className="ops-eyebrow">New record</p><h2>Save a mission draft</h2></div>
          <StatusTag>Draft only</StatusTag>
        </div>
        <form className="draft-form" onSubmit={submit}>
          <label>Mission name<input value={name} onChange={(event) => setName(event.target.value)} maxLength="64" required placeholder="e.g. East orchard survey" /></label>
          <label>Field or block<input value={field} onChange={(event) => setField(event.target.value)} maxLength="64" required placeholder="e.g. Block C" /></label>
          <button className="ops-primary-button" disabled={saving}>{saving ? 'Saving…' : 'Save draft'}</button>
        </form>
        {message && <p className="form-feedback" role="status">{message}</p>}
        <p className="panel-note">Saved in the mock backend memory; drafts clear when the demo server restarts.</p>
      </section>
      <section className="ops-panel recent-panel">
        <div className="panel-heading"><div><p className="ops-eyebrow">Activity history</p><h2>Mission log</h2></div><StatusTag>Sample records</StatusTag></div>
        <MissionTable missions={snapshot.recentMissions} />
      </section>
    </>
  )
}

function AircraftPage({ aircraft, telemetry }) {
  const specification = [
    ['Platform', aircraft.model],
    ['Concept identifier', aircraft.demoId],
    ['Configuration', 'Quadcopter · modular payload mount'],
    ['Payload concept', 'RGB imagery / near-infrared option'],
    ['Navigation concept', 'RTK positioning target; not connected'],
    ['Max takeoff mass', aircraft.specifications.takeoffMass],
    ['Endurance target', aircraft.specifications.endurance],
    ['Coverage projection', aircraft.specifications.coverage],
    ['Image detail target', aircraft.specifications.groundSamplingDistance],
  ]
  return (
    <>
      <SectionTitle eyebrow="Aircraft record" title={aircraft.model} detail="Concept specification and simulated usage. Not a certified or airworthy configuration." />
      <div className="ops-metrics">
        <Metric label="Logged air time" value={`${aircraft.loggedHours} h`} note="Sample lifetime total" />
        <Metric label="Recorded sorties" value={aircraft.totalSorties} note="Demo log entries" accent="metric-lime" />
        <Metric label="Service interval" value={`${aircraft.serviceIntervalHours} h`} note="Illustrative schedule only" accent="metric-orange" />
      </div>
      <section className="ops-panel aircraft-panel">
        <div className="panel-heading"><div><p className="ops-eyebrow">Platform details</p><h2>Configuration record</h2></div><StatusTag tone="warning">Concept data</StatusTag></div>
        <dl className="spec-list">
          {specification.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
        <div className="sensor-note">
          <span className="sensor-mark" aria-hidden="true">i</span>
          <p><strong>Sensor channels are not connected.</strong> The dashboard does not show real imagery, NDVI, calibration values or GPS coordinates.</p>
        </div>
        <p className="panel-note">Latest sample status: {telemetry.flightMode}. All live-style values are generated by the local demo API.</p>
      </section>
    </>
  )
}

function PostFlightPage({ record }) {
  return (
    <>
      <SectionTitle eyebrow="After a flight" title="Close the loop after every sortie." detail="A sample post-flight record, including data review and airframe follow-up." />
      <section className="ops-panel postflight-summary">
        <div><p className="ops-eyebrow">Most recent sample record</p><h2>{record.missionName}</h2><p>{record.field} <span>·</span> {formatDate(record.completedAt)}</p></div>
        <StatusTag tone="warning">Demo record</StatusTag>
      </section>
      <div className="postflight-grid">
        <section className="ops-panel">
          <div className="panel-heading"><div><p className="ops-eyebrow">Close-out sequence</p><h2>Post-flight checklist</h2></div></div>
          <ol className="check-list">
            {record.checklist.map((item) => <li key={item.label}><span className={`check-mark ${item.state}`} aria-hidden="true">{item.state === 'complete' ? '✓' : '·'}</span><div><strong>{item.label}</strong><small>{item.note}</small></div><StatusTag tone={item.state === 'complete' ? 'good' : 'neutral'}>{item.state === 'complete' ? 'Sample complete' : 'Not connected'}</StatusTag></li>)}
          </ol>
        </section>
        <section className="ops-panel">
          <div className="panel-heading"><div><p className="ops-eyebrow">Data package</p><h2>Imagery review</h2></div><StatusTag>Unavailable</StatusTag></div>
          <div className="data-state">
            <span className="data-state-icon" aria-hidden="true">×</span>
            <div><strong>No imagery source connected</strong><p>Upload, processing, calibration and crop-index outputs are outside this demo.</p></div>
          </div>
          <div className="record-facts"><div><span>Flight log</span><strong>Sample only</strong></div><div><span>Position source</span><strong>No GPS</strong></div><div><span>Operator review</span><strong>Not recorded</strong></div></div>
        </section>
      </div>
    </>
  )
}

function MaintenancePage({ aircraft, records }) {
  return (
    <>
      <SectionTitle eyebrow="Service log" title="Keep the airframe ready for its next field day." detail="Example inspection cadence and maintenance notes. Replace with verified service records before operational use." />
      <div className="ops-metrics">
        <Metric label="Next inspection" value={`${aircraft.serviceDueHours} h`} note="Demo interval remaining" accent="metric-orange" />
        <Metric label="Battery cycles" value={aircraft.batteryCycles} note="Sample pack history" accent="metric-lime" />
        <Metric label="Open service items" value="n/a" note="No real aircraft inspected" />
      </div>
      <section className="ops-panel recent-panel">
        <div className="panel-heading"><div><p className="ops-eyebrow">Maintenance record</p><h2>Inspection and service notes</h2></div><StatusTag>Mock entries</StatusTag></div>
        <div className="service-list">
          {records.map((record) => (
            <article key={record.id} className="service-row">
              <span className={`service-symbol ${record.state}`} aria-hidden="true">{record.state === 'planned' ? '○' : '✓'}</span>
              <div><strong>{record.title}</strong><p>{record.detail}</p></div>
              <div className="service-date"><span>{record.when}</span><StatusTag tone={record.state === 'planned' ? 'warning' : 'good'}>{record.state === 'planned' ? 'Scheduled · demo' : 'Logged · demo'}</StatusTag></div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

export default function OperationsDashboard() {
  const [page, setPage] = useState('overview')
  const [snapshot, setSnapshot] = useState(null)
  const [error, setError] = useState('')
  const [lastUpdated, setLastUpdated] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    let active = true
    async function refresh() {
      try {
        const data = await getOperations()
        if (!active) return
        setSnapshot(data)
        setLastUpdated(data.data.generatedAt)
        setError('')
      } catch (requestError) {
        if (!active) return
        setError(requestError instanceof Error ? requestError.message : 'The demo API could not be reached.')
      }
    }
    refresh()
    const interval = window.setInterval(refresh, 8_000)
    return () => {
      active = false
      window.clearInterval(interval)
    }
  }, [refreshKey])

  function addMission(mission) {
    setSnapshot((current) => current && ({
      ...current,
      recentMissions: [mission, ...current.recentMissions],
    }))
  }

  const activePage = pages.find((item) => item.id === page) || pages[0]
  return (
    <div className="ops-shell">
      <a className="skip-link" href="#ops-main">Skip to dashboard content</a>
      <aside className="ops-sidebar">
        <a className="ops-brand" href="/" aria-label="Aero Scout public website">
          <img className="brand-logo" src="/AeroScout2.svg" alt="" />
          <span><strong>Aero Scout</strong><small>Operations desk</small></span>
        </a>
        <p className="nav-heading">WORKSPACE</p>
        <nav className="ops-nav" aria-label="Dashboard sections">
          {pages.map((item) => (
            <button key={item.id} className={page === item.id ? 'selected' : ''} onClick={() => setPage(item.id)} aria-current={page === item.id ? 'page' : undefined}>
              <span className="nav-icon" aria-hidden="true">{item.icon}</span>{item.label}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="connection-card">
            <span className="connection-indicator" />
            <div><strong>Demo environment</strong><small>No aircraft connected</small></div>
          </div>
          <a className="back-to-site" href="/">← Public website</a>
          <p className="build-label">AERO SCOUT X · PREVIEW</p>
        </div>
      </aside>

      <div className="ops-main-column">
        <header className="ops-topbar">
          <div><p className="ops-breadcrumb">AERO SCOUT <span>/</span> {activePage.label}</p><p className="ops-date">{new Intl.DateTimeFormat([], { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date())}</p></div>
          <div className="topbar-status"><StatusTag tone="warning">SIMULATED DATA</StatusTag><span>{lastUpdated ? `Updated ${formatTime(lastUpdated)}` : 'Waiting for demo API'}</span></div>
        </header>
        <div className="simulation-notice" role="note">
          <strong>Preview only</strong>
          <span>Every changing value is generated sample data. No aircraft, sensor feed, GPS or flight command is connected.</span>
        </div>
        <main className="ops-main" id="ops-main">
          {error && <div className="api-error" role="alert"><div><strong>Demo data unavailable</strong><span>{snapshot ? `${error} Showing the last loaded sample.` : error}</span></div><button onClick={() => setRefreshKey((key) => key + 1)}>Retry connection</button></div>}
          {!snapshot && !error && <div className="loading-panel" role="status">Connecting to the local demo API…</div>}
          {!snapshot && error && <div className="loading-panel"><strong>Dashboard data did not load.</strong><p>Start the backend from the project instructions, then retry.</p></div>}
          {snapshot && page === 'overview' && <OverviewPage snapshot={snapshot} navigate={setPage} />}
          {snapshot && page === 'missions' && <MissionsPage snapshot={snapshot} onMissionSaved={addMission} />}
          {snapshot && page === 'aircraft' && <AircraftPage aircraft={snapshot.aircraft} telemetry={snapshot.telemetry} />}
          {snapshot && page === 'postflight' && <PostFlightPage record={snapshot.postFlight} />}
          {snapshot && page === 'maintenance' && <MaintenancePage aircraft={snapshot.aircraft} records={snapshot.maintenance} />}
          <footer className="ops-footer">Sample operations interface · Not for flight planning, navigation or aircraft control.</footer>
        </main>
      </div>
    </div>
  )
}
