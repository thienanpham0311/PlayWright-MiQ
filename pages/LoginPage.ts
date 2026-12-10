import { Locator, Page } from '@playwright/test';

export class LoginPage {
    private readonly emailInput: Locator;
    private readonly passwordInput: Locator;
    private readonly managementButton: Locator;
    private readonly posButton: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {
        this.emailInput = page.locator('input#login-email');
        this.passwordInput = page.locator('input#login-password');
        this.managementButton = page.locator('button[value="overview"]');
        this.posButton = page.locator('button[value="pos"]');
        this.errorMessage = page.locator('.fui-MessageBarBody');
    }

    async login(email: string, password: string) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.managementButton.click();
    }

    async loginToPos(email: string, password: string) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.posButton.click();
    }
}
