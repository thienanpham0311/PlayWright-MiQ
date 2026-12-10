import { Account } from './Account';
import { Config } from './Config';
import { Environment } from './Environment';

export class ConfigReader {
    static get environment() {
        // Use `?? Environment.DEV` if a default environment is needed.
        const env = process.env.ENV;
        if (env !== Environment.DEV && env !== Environment.UAT && env !== Environment.PROD) {
            throw new Error('ENV must be dev, uat, or prod.');
        }

        return env;
    }

    static get baseUrl() {
        const env = this.environment;
        const { baseUrl } = Config[env];
        if (!baseUrl) {
            throw new Error(`Set MIQ_${env.toUpperCase()}_BASE_URL in .env.`);
        }

        return baseUrl;
    }

    static getAccount(account: Account) {
        const env = this.environment;
        const { username, password } = Config[env].accounts[account];
        if (!username || !password) {
            const prefix = `MIQ_${env.toUpperCase()}_${account.toUpperCase()}`;
            throw new Error(`Set ${prefix}_USERNAME and ${prefix}_PASSWORD in .env.`);
        }

        return { username, password };
    }
}
