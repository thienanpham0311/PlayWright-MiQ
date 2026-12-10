import { test, expect } from '../fixtures/base-fixture';
import { Account } from '../config/Account';
import { LoginFlow } from '../flows/LoginFlow';
import { LoginPage } from '../pages/LoginPage';
import { OverviewHomePage } from '../pages/OverviewHomePage';
import { ProductPage } from '../pages/ProductPage';

test('Admin can create, edit, and delete a product', async ({ page }) => {
    test.setTimeout(90_000);
    const loginFlow = new LoginFlow(new LoginPage(page));
    const overviewHomePage = new OverviewHomePage(page);
    const productPage = new ProductPage(page);
    const name = 'Điều Hoà Sharp 1HP Inverter';
    const cost = '4200000';
    const price = '7000000';
    const stock = '50';
    const editedCost = '4300000';
    const editedPrice = '7100000';
    const editedName = `${name} [Edited]`;

    await loginFlow.loginAs(Account.ADMIN);
    await overviewHomePage.clickMenuDanhSachHangHoa();
    await productPage.clickThemHangHoa();

    await productPage.nameInput.fill(name);
    await productPage.editPrices(cost, price);
    await productPage.stockInput.fill(stock);
    await productPage.saveInformation();

    await productPage.searchProduct(name);
    await productPage.clickEditProduct(name);
    await expect(productPage.nameInput).toHaveValue(name);
    await expect(productPage.costInput).toHaveValue(cost);
    await expect(productPage.priceInput).toHaveValue(price);

    await productPage.nameInput.fill(editedName);
    await productPage.editPrices(editedCost, editedPrice);
    await productPage.saveInformation();

    await productPage.searchProduct(editedName);
    await productPage.clickEditProduct(editedName);
    await expect(productPage.nameInput).toHaveValue(editedName);
    await expect(productPage.costInput).toHaveValue(editedCost);
    await expect(productPage.priceInput).toHaveValue(editedPrice);
    await productPage.saveInformation();

    await productPage.searchProduct(editedName);
    await productPage.clickDeleteProduct(editedName);
    await productPage.cancelDeleteProduct();
    await expect(productPage.editButton(editedName)).toBeVisible();

    await productPage.clickDeleteProduct(editedName);
    await productPage.confirmDeleteProduct();
    await expect(productPage.deleteSuccessMessage).toHaveText('Đã đưa hàng vào mục Đã xóa');
});
