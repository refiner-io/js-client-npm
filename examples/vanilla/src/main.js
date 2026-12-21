import './style.css';

const environmentId = (import.meta.env.VITE_REFINER_ENVIRONMENT_ID || '').trim();
const surveyId = (import.meta.env.VITE_REFINER_SURVEY_ID || '').trim();
const sampleUser = {
  id: 'sample-user-1',
  email: 'jane@example.com',
  name: 'Jane Doe',
};

const app = document.querySelector('#app');

function render(status, detail, ready) {
  document.body.classList.toggle('refiner-ready', ready);
  app.innerHTML = `
    <h1>Refiner vanilla sample</h1>
    <p>This page loads <code>refiner-js</code>, sets the Environment ID, and identifies a sample user.</p>
    <div class="status">
      <strong>${status}</strong>
      <span>${detail}</span>
    </div>
    <div class="actions">
      <button type="button" data-action="event" ${ready ? '' : 'disabled'}>Track sample event</button>
      <button type="button" data-action="survey" ${ready && surveyId ? '' : 'disabled'}>Show survey for testing</button>
      <button type="button" data-action="reset" ${ready ? '' : 'disabled'}>Reset sample user</button>
    </div>
    <ol>
      <li>Copy <code>.env.example</code> to <code>.env.local</code>.</li>
      <li>Set <code>VITE_REFINER_ENVIRONMENT_ID</code> from Settings &gt; JavaScript SDK.</li>
      <li>Restart <code>npm run dev</code> after changing the env file.</li>
      <li>After the SDK loads, this sample turns on Debug Mode and shows the Debug Panel.</li>
    </ol>
    <p>A survey appears only when a published survey matches this user, or when a Survey ID is set and you launch it for testing.</p>
  `;
}

async function loadRefiner() {
  const imported = await import('refiner-js');
  return imported.default;
}

async function start() {
  if (!environmentId) {
    render(
      'Environment ID needed',
      'Set VITE_REFINER_ENVIRONMENT_ID in .env.local, then restart the dev server.',
      false,
    );
    return;
  }

  render('Loading Refiner', 'The SDK script is loading from js.refiner.io.', false);

  try {
    const _refiner = await loadRefiner();
    await _refiner('setProject', environmentId);
    await _refiner('identifyUser', sampleUser);
    await _refiner('enableDebugMode');
    render(
      'Refiner is ready',
      'The sample user sample-user-1 is identified. Open Debug Mode details in the panel or the browser console.',
      true,
    );

    app.addEventListener('click', async (event) => {
      const button = event.target.closest('button');
      if (!button) return;

      if (button.dataset.action === 'event') {
        await _refiner('trackEvent', 'SampleEvent');
        render('Event tracked', 'Sent SampleEvent for sample-user-1.', true);
      }

      if (button.dataset.action === 'survey' && surveyId) {
        await _refiner('showForm', surveyId, true);
        render('Survey launch requested', 'Called showForm with the testing flag for the configured Survey ID.', true);
      }

      if (button.dataset.action === 'reset') {
        await _refiner('resetUser');
        render('Sample user reset', 'Called resetUser. Identify the user again by reloading the page.', true);
      }
    });
  } catch (error) {
    render(
      'Refiner failed to load',
      error instanceof Error ? error.message : 'Unknown error',
      false,
    );
  }
}

start();
