import { test } from '../../fixtures/fixture';

test('rejects invalid credentials without opening a session', async ({ loginPage }) => {
    await loginPage.navigate();
    await loginPage.login(process.env.USER || 'Admin', 'invalid-password-for-test');

    await loginPage.errorMessage('Invalid credentials');
    await loginPage.expectLoginPageVisible();
});
