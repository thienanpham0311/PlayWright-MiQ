import { test, expect } from '../fixtures/base-fixture';
import { invalidLogins } from '../config/TestData';
import { Account } from '../config/Account';
import { LoginFlow } from '../flows/LoginFlow';
import { LoginPage } from '../pages/LoginPage';
import { OverviewHomePage } from '../pages/OverviewHomePage';

test.describe.configure({ retries: 2 });

test('Admin can log in to the management page', async ({ page }) => {
    const loginFlow = new LoginFlow(new LoginPage(page));
    const overviewHomePage = new OverviewHomePage(page);

    await loginFlow.loginAs(Account.ADMIN);
    await overviewHomePage.clickAvatar();

    expect(await overviewHomePage.getAccountName()).toBe('Nguyễn Minh Anh');
});

for (const { name, username, password } of invalidLogins) {
    test(`Login fails with ${name}`, async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.login(username, password);

        await expect(loginPage.errorMessage).toHaveText('Email hoặc mật khẩu chưa đúng.');
    });
}
