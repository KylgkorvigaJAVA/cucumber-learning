import { Given, When, Then } from '@cucumber/cucumber';
import assert from 'node:assert';

Given('I open the homepage', async function () {
  await this.page.goto('https://practice.expandtesting.com/', {
    waitUntil: 'networkidle2'
  });
});

When('I click the {string} link', async function (linkText) {
  const clicked = await this.page.evaluate((text) => {
    const links = [...document.querySelectorAll('a')];

    const link = links.find(a =>
      a.innerText.trim().includes(text)
    );

    if (!link) {
      return false;
    }

    link.click();
    return true;
  }, linkText);

  assert.equal(clicked, true, `Linki "${linkText}" ei leitud`);

  await this.page.waitForNavigation({
    waitUntil: 'networkidle2'
  });
});

Then('I should be on the login page', async function () {
  const currentUrl = this.page.url();

  assert.ok(
    currentUrl.includes('/login'),
    `Expected URL to contain /login, but got ${currentUrl}`
  );

  const heading = await this.page.$eval('h1', el => el.textContent.trim());

  assert.ok(
    heading.toLowerCase().includes('login'),
    `Expected heading to include login, but got "${heading}"`
  );

  console.log('✅ Navigation to login screen was successful');
});