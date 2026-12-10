import { test, expect } from '../fixtures/base-fixture';
import { Account } from '../config/Account';
import { productData } from '../config/TestData';
import { LoginFlow } from '../flows/LoginFlow';
import { LoginPage } from '../pages/LoginPage';
import { OverviewHomePage } from '../pages/OverviewHomePage';
import { ProductPage } from '../pages/ProductPage';

test('Admin can edit and restore product prices', async ({ page }) => {
    test.setTimeout(90_000);
    const loginFlow = new LoginFlow(new LoginPage(page));
    const overviewHomePage = new OverviewHomePage(page);
    const productPage = new ProductPage(page);
    const { name, cost, price } = productData.priceEdit;

    await loginFlow.loginAs(Account.ADMIN);
    await overviewHomePage.clickMenuDanhSachHangHoa();
    await productPage.openProductForEditing(name);

    const originalCost = await productPage.costInput.inputValue();
    const originalPrice = await productPage.priceInput.inputValue();

    await productPage.editPrices(cost, price);
    await productPage.saveInformation();
    await productPage.openProductForEditing(name);
    await expect(productPage.costInput).toHaveValue(cost);
    await expect(productPage.priceInput).toHaveValue(price);

    await productPage.editPrices(originalCost, originalPrice);
    await productPage.saveInformation();
    await productPage.openProductForEditing(name);
    await expect(productPage.costInput).toHaveValue(originalCost);
    await expect(productPage.priceInput).toHaveValue(originalPrice);
});
