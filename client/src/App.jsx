import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [health, setHealth] = useState({
    status: 'checking',
    message: 'Checking the Express API...',
  })
  const [checkCount, setCheckCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function checkHealth() {
      try {
        const response = await fetch('/api/health', {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(`Health check failed with status ${response.status}.`)
        }

        const data = await response.json()

        if (data.status !== 'OK') {
          throw new Error('The API returned an unexpected health status.')
        }

        setHealth({ status: 'online', message: 'Express API is online.' })
      } catch (error) {
        if (controller.signal.aborted) {
          return
        }

        setHealth({
          status: 'offline',
          message:
            error instanceof Error
              ? error.message
              : 'Could not connect to the Express API.',
        })
      }
    }

    checkHealth()

    return () => controller.abort()
  }, [checkCount])

  return (
    <div className="app">
      <header className="topbar">
        <div className="navbar">
          <a className="brand" href="#home">
            Practice Project
          </a>
          <nav className="navigation" aria-label="Main navigation">
            <a className="nav-link" href="#home">
              Home
            </a>
            <details className="menu">
              <summary>Menu</summary>
              <div className="menu-panel">
                <a href="#api-status">API status</a>
                <a href="/api/health">Health JSON</a>
                <span>Projects (coming soon)</span>
                <span>Settings (coming soon)</span>
              </div>
            </details>
          </nav>
        </div>
      </header>

      <main className="content" id="home">
        <section className="intro">
          <p className="eyebrow">React client · Express API</p>
          <h1>
            Welcome to your <span>practice project.</span>
          </h1>
          <p className="intro-copy">
            A simple React page connected to your Express backend. Use it to
            practice building full-stack features.
          </p>
          <a className="primary-link" href="#api-status">
            Check server status
          </a>
        </section>

        <section
          className="status-card"
          id="api-status"
          aria-live="polite"
          aria-labelledby="status-title"
        >
          <div className="status-copy">
            <p className="eyebrow">Backend connection</p>
            <h2 id="status-title">API health</h2>
            <p>{health.message}</p>
          </div>
          <div className="status-action">
            <span className={`status-badge ${health.status}`}>
              <span className="status-dot" aria-hidden="true" />
              {health.status}
            </span>
            <button
              type="button"
              onClick={() => setCheckCount((count) => count + 1)}
              disabled={health.status === 'checking'}
            >
              Check again
            </button>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
