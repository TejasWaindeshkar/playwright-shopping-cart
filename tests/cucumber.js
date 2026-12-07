module.exports = {
  default: {
    paths: ['tests/features/**/*.feature'],
    require: [
      'tests/fixtures/cucumber-world.js',
      'tests/step-definitions/**/*.js',
    ],
    format: [
      'progress',
      'html:tests/reports/shopping-cart-report.html',
      'json:tests/reports/shopping-cart-report.json',
    ],
    parallel: 1,
    formatOptions: {
      snippetInterface: 'async-await',
    },
  },
};
