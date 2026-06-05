import { Before, After, setDefaultTimeout } from '@cucumber/cucumber';
import puppeteer from 'puppeteer';

setDefaultTimeout(30 * 1000);

Before(async function () {
  this.browser = await puppeteer.launch({
    headless: false,
    slowMo: 100
  });

  this.page = await this.browser.newPage();
});

After(async function () {
  await this.browser.close();
});