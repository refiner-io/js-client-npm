import _refiner = require('./index');

async function exercisePublicMethods(): Promise<void> {
  await _refiner('setProject', 'YOUR_ENVIRONMENT_ID');
  await _refiner('identifyUser', {
    id: 'USER-ID-ABC-123',
    email: 'jane@example.com',
    name: 'Jane Doe',
    role: 'admin',
    account: {
      id: 'ACCOUNT-ID-ABC-12345',
      name: 'Example Inc.',
    },
  }, {
    locale: 'en',
    country: 'fr',
    write_operation: 'append',
  });
  await _refiner('trackEvent', 'OnboardingCompleted');
  await _refiner('showForm', 'YOUR_SURVEY_ID');
  await _refiner('showForm', 'YOUR_SURVEY_ID', true);
  await _refiner('resetUser');
  await _refiner('enableDebugMode');
  await _refiner('disableDebugMode');
  await _refiner('setColorScheme', 'auto');
  await _refiner('requireUserConsent');
  await _refiner('confirmUserConsent');
  await _refiner('onComplete', (formId, responseData) => {
    void formId;
    void responseData;
  });
}

void exercisePublicMethods;
