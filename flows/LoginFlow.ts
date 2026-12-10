import { LoginPage } from '../pages/LoginPage';
import { Account } from '../config/Account';
import { ConfigReader } from '../config/ConfigReader';

export class LoginFlow {
    constructor(private readonly loginPage: LoginPage) {}

    async loginAs(account: Account) {
        const { username, password } = ConfigReader.getAccount(account);
        await this.loginPage.login(username, password);
    }
}
