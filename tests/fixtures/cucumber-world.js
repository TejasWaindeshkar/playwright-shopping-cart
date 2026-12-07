const { After, Before, Status, World, setWorldConstructor } = require('@cucumber/cucumber');
const { chromium } = require('@playwright/test');

class ShoppingWorld extends World {
  async startBrowser() {
    this.browser = await chromium.launch({ channel: 'chrome', headless: true });
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
  }

  async closeBrowser() {
    await this.context?.close();
    await this.browser?.close();
  }
}

setWorldConstructor(ShoppingWorld);

Before(async function () {
  await this.startBrowser();
});

After(async function ({ result }) {
  if (result?.status === Status.FAILED && this.page) {
    await this.attach(await this.page.screenshot({ fullPage: true }), 'image/png');
  }
  await this.closeBrowser();
});
