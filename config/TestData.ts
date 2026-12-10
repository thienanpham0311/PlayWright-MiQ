export const loginData = {
    invalid: [
        { name: 'an unregistered email and invalid password', username: 'miq-test@example.invalid', password: 'wrongPassword' },
        { name: 'another unregistered email', username: 'miq-other@example.invalid', password: 'abc123' },
        { name: 'invalid email format', username: 'anp', password: 'invalidPassword' },
    ],
    errorMessage: 'Email hoặc mật khẩu chưa đúng.',
};

export const productData = {
    priceEdit: {
        name: 'siu đen màn 14pro',
        cost: '15000',
        price: '20000',
    },
    create: {
        name: 'Điều Hoà Sharp 1HP Inverter',
        cost: '4200000',
        price: '7000000',
        stock: '50',
        editedCost: '4300000',
        editedPrice: '7100000',
    },
    deleteMessage: 'Đã đưa hàng vào mục Đã xóa',
};
