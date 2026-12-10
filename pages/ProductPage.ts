import { Locator, Page } from '@playwright/test';

export class ProductPage {
    private readonly addButton: Locator;
    private readonly previewEditButton: Locator;
    private readonly searchInput: Locator;
    private readonly saveButton: Locator;
    private readonly cancelDeleteButton: Locator;
    private readonly confirmDeleteButton: Locator;
    readonly nameInput: Locator;
    readonly stockInput: Locator;
    readonly costInput: Locator;
    readonly priceInput: Locator;
    readonly deleteSuccessMessage: Locator;

    constructor(private readonly page: Page) {
        this.addButton = page.locator('button[type="button"][data-primary="true"]')
            .and(page.getByRole('button', { name: 'Thêm hàng hóa', exact: true }));
        this.previewEditButton = page.locator('.record-preview-actions button[type="button"]:enabled')
            .and(page.getByRole('button', { name: 'Chỉnh sửa', exact: true }));
        this.searchInput = page.locator('input[aria-label="Tìm tên hàng, mã sản phẩm..."]');
        this.nameInput = page.locator('input[name="name"]');
        this.stockInput = page.locator('input[name="stock"][type="number"]');
        this.costInput = page.locator('input[name="cost"][type="number"]');
        this.priceInput = page.locator('input[name="price"][type="number"]');
        this.saveButton = page.locator('button[type="submit"]')
            .and(page.getByRole('button', { name: 'Lưu thông tin', exact: true }));
        this.cancelDeleteButton = page.getByRole('button', { name: 'Hủy', exact: true });
        this.confirmDeleteButton = page.locator('button[type="button"]:not([aria-label])')
            .and(page.getByRole('button', { name: 'Xóa hàng', exact: true }));
        this.deleteSuccessMessage = page.locator('div.toast[role="status"] > span')
            .and(page.getByText('Đã đưa hàng vào mục Đã xóa', { exact: true }));
    }

    editButton(name: string) {
        return this.page.getByRole('button', { name: `Sửa ${name}`, exact: true });
    }

    async clickThemHangHoa() {
        await this.addButton.click();
    }

    async searchProduct(name: string) {
        await this.searchInput.fill(name);
        await this.searchInput.press('Enter');
    }

    async clickEditProduct(name: string) {
        await this.editButton(name).click();
        await this.nameInput.waitFor({ state: 'visible' });
    }

    async openProductForEditing(name: string) {
        const product = this.page.locator('button.record-toggle')
            .and(this.page.getByRole('button', { name, exact: true }));

        if (await product.getAttribute('aria-expanded') !== 'true') {
            await product.click();
        }

        await this.previewEditButton.first().click();
        await this.costInput.waitFor({ state: 'visible' });
    }

    async editPrices(cost: string, price: string) {
        await this.costInput.fill(cost);
        await this.priceInput.fill(price);
    }

    async saveInformation() {
        await this.saveButton.click();
        await this.costInput.waitFor({ state: 'hidden' });
    }

    async clickDeleteProduct(name: string) {
        await this.page.getByRole('button', { name: `Xóa ${name}`, exact: true }).click();
        await this.confirmDeleteButton.waitFor({ state: 'visible' });
    }

    async cancelDeleteProduct() {
        await this.cancelDeleteButton.click();
        await this.confirmDeleteButton.waitFor({ state: 'hidden' });
    }

    async confirmDeleteProduct() {
        await this.confirmDeleteButton.click();
    }
}
