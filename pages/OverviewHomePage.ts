import { expect, Locator, Page } from '@playwright/test';

export class OverviewHomePage {
    private readonly avatar: Locator;
    private readonly productMenu: Locator;
    private readonly productList: Locator;
    private readonly accountName: Locator;

    constructor(page: Page) {
        this.avatar = page.locator('span.avatar');
        this.accountName = page.locator('div.account-name');
        this.productMenu = page.getByRole('button', { name: 'Hàng hóa', exact: true });
        this.productList = page.locator('span.reference-menu-label')
            .and(page.getByText('Danh sách hàng hóa', { exact: true }));
    }

    async clickAvatar() {
        await this.avatar.click();
    }

    async getAccountName() {
        const text = await this.accountName.innerText();
        return text.trim().split('\n')[0].trim();
    }

    async clickMenuDanhSachHangHoa() {
        await expect(async () => {
            await this.productMenu.hover({ timeout: 1_000 });
            await expect(this.productList).toBeVisible({ timeout: 1_000 });
        }).toPass({ timeout: 30_000 });
        await this.productList.click();
    }
}
