'use client'

import { useEffect, useState } from 'react'

const environmentId = (process.env.NEXT_PUBLIC_REFINER_ENVIRONMENT_ID || '').trim()
const surveyId = (process.env.NEXT_PUBLIC_REFINER_SURVEY_ID || '').trim()
const sampleUser = {
  id: 'sample-user-1',
  email: 'jane@example.com',
  name: 'Jane Doe',
}

async function loadRefiner() {
  const imported = await import('refiner-js')
  return imported.default
}

export default function Home() {
  const [status, setStatus] = useState('Starting')
  const [detail, setDetail] = useState('Preparing the Refiner sample.')
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancelled = false

    async function start() {
      if (!environmentId) {
        setStatus('Environment ID needed')
        setDetail('Set NEXT_PUBLIC_REFINER_ENVIRONMENT_ID in .env.local, then restart the dev server.')
        return
      }

      setStatus('Loading Refiner')
      setDetail('The SDK script is loading from js.refiner.io.')

      try {
        const _refiner = await loadRefiner()
        if (cancelled) return
        await _refiner('setProject', environmentId)
        await _refiner('identifyUser', sampleUser)
        await _refiner('enableDebugMode')
        if (cancelled) return
        setStatus('Refiner is ready')
        setDetail('The sample user sample-user-1 is identified. Open Debug Mode details in the panel or the browser console.')
        setReady(true)
        document.body.classList.add('refiner-ready')
      } catch (error) {
        if (cancelled) return
        setStatus('Refiner failed to load')
        setDetail(error instanceof Error ? error.message : 'Unknown error')
      }
    }

    start()

    return () => {
      cancelled = true
    }
  }, [])

  async function trackSampleEvent() {
    const _refiner = await loadRefiner()
    await _refiner('trackEvent', 'SampleEvent')
    setStatus('Event tracked')
    setDetail('Sent SampleEvent for sample-user-1.')
  }

  async function showSurvey() {
    const _refiner = await loadRefiner()
    await _refiner('showForm', surveyId, true)
    setStatus('Survey launch requested')
    setDetail('Called showForm with the testing flag for the configured Survey ID.')
  }

  async function resetSampleUser() {
    const _refiner = await loadRefiner()
    await _refiner('resetUser')
    setStatus('Sample user reset')
    setDetail('Called resetUser. Identify the user again by reloading the page.')
  }

  return (
    <main>
      <h1>Refiner Next.js sample</h1>
      <p>This page loads <code>refiner-js</code>, sets the Environment ID, and identifies a sample user.</p>
      <div className="status">
        <strong>{status}</strong>
        <span>{detail}</span>
      </div>
      <div className="actions">
        <button type="button" disabled={!ready} onClick={trackSampleEvent}>Track sample event</button>
        <button type="button" disabled={!ready || !surveyId} onClick={showSurvey}>Show survey for testing</button>
        <button type="button" disabled={!ready} onClick={resetSampleUser}>Reset sample user</button>
      </div>
      <ol>
        <li>Copy <code>.env.example</code> to <code>.env.local</code>.</li>
        <li>Set <code>NEXT_PUBLIC_REFINER_ENVIRONMENT_ID</code> from Settings &gt; JavaScript SDK.</li>
        <li>Restart <code>npm run dev</code> after changing the env file.</li>
        <li>After the SDK loads, this sample turns on Debug Mode and shows the Debug Panel.</li>
      </ol>
      <p>A survey appears only when a published survey matches this user, or when a Survey ID is set and you launch it for testing.</p>
    </main>
  )
}
