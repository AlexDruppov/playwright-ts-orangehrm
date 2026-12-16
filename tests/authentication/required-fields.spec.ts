import { test } from '../../fixtures/fixture';

test('requires username and password before login', async ({ loginPage }) => {
    await loginPage.navigate();
    await loginPage.login('', '');

    await loginPage.expectRequiredFieldMessage('Username');
    await loginPage.expectRequiredFieldMessage('Password');

    await loginPage.login(process.env.USER || 'Admin', '');
    await loginPage.expectRequiredFieldMessage('Password');
});
