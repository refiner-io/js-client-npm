<template>
  <main :class="{ ready }">
    <h1>Refiner Vue.js sample</h1>
    <p>This page loads <code>refiner-js</code>, sets the Environment ID, and identifies a sample user.</p>
    <div class="status">
      <strong>{{ status }}</strong>
      <span>{{ detail }}</span>
    </div>
    <div class="actions">
      <button type="button" :disabled="!ready" @click="trackSampleEvent">Track sample event</button>
      <button type="button" :disabled="!ready || !surveyId" @click="showSurvey">Show survey for testing</button>
      <button type="button" :disabled="!ready" @click="resetSampleUser">Reset sample user</button>
    </div>
    <ol>
      <li>Copy <code>.env.example</code> to <code>.env.local</code>.</li>
      <li>Set <code>VITE_REFINER_ENVIRONMENT_ID</code> from Settings &gt; JavaScript SDK.</li>
      <li>Restart <code>npm run dev</code> after changing the env file.</li>
      <li>After the SDK loads, this sample turns on Debug Mode and shows the Debug Panel.</li>
    </ol>
    <p>A survey appears only when a published survey matches this user, or when a Survey ID is set and you launch it for testing.</p>
  </main>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import _refiner from 'refiner-js'

const environmentId = (import.meta.env.VITE_REFINER_ENVIRONMENT_ID || '').trim()
const surveyId = (import.meta.env.VITE_REFINER_SURVEY_ID || '').trim()
const sampleUser = {
  id: 'sample-user-1',
  email: 'jane@example.com',
  name: 'Jane Doe',
}

const status = ref('Starting')
const detail = ref('Preparing the Refiner sample.')
const ready = ref(false)

onMounted(async () => {
  if (!environmentId) {
    status.value = 'Environment ID needed'
    detail.value = 'Set VITE_REFINER_ENVIRONMENT_ID in .env.local, then restart the dev server.'
    return
  }

  status.value = 'Loading Refiner'
  detail.value = 'The SDK script is loading from js.refiner.io.'

  try {
    await _refiner('setProject', environmentId)
    await _refiner('identifyUser', sampleUser)
    await _refiner('enableDebugMode')
    status.value = 'Refiner is ready'
    detail.value = 'The sample user sample-user-1 is identified. Open Debug Mode details in the panel or the browser console.'
    ready.value = true
  } catch (error) {
    status.value = 'Refiner failed to load'
    detail.value = error instanceof Error ? error.message : 'Unknown error'
  }
})

async function trackSampleEvent() {
  await _refiner('trackEvent', 'SampleEvent')
  status.value = 'Event tracked'
  detail.value = 'Sent SampleEvent for sample-user-1.'
}

async function showSurvey() {
  await _refiner('showForm', surveyId, true)
  status.value = 'Survey launch requested'
  detail.value = 'Called showForm with the testing flag for the configured Survey ID.'
}

async function resetSampleUser() {
  await _refiner('resetUser')
  status.value = 'Sample user reset'
  detail.value = 'Called resetUser. Identify the user again by reloading the page.'
}
</script>
