const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EUR' });

export const formatMoney = (value) => money.format(value);
