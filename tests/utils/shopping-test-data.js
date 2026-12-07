const products = Object.freeze({
  Laptop: Object.freeze({ name: 'Laptop', unitPrice: '$1000', formattedPrice: '$1000.00' }),
  Mango: Object.freeze({ name: 'Mango', unitPrice: '$1', formattedPrice: '$1.00' }),
});

module.exports = {
  baseUrl: 'https://www.scriptedqa.com/',
  products,
};
