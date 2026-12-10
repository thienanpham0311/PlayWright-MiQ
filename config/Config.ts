import { Account } from './Account';
import { Environment } from './Environment';

function readEnvironment(prefix: string) {
    return {
        baseUrl: process.env[`${prefix}_BASE_URL`],
        accounts: {
            [Account.ADMIN]: {
                username: process.env[`${prefix}_ADMIN_USERNAME`],
                password: process.env[`${prefix}_ADMIN_PASSWORD`],
            },
        },
    };
}

export const Config = {
    [Environment.DEV]: readEnvironment('MIQ_DEV'),
    [Environment.UAT]: readEnvironment('MIQ_UAT'),
    [Environment.PROD]: readEnvironment('MIQ_PROD'),
};
