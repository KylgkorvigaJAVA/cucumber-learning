import { Given, When, Then } from '@cucumber/cucumber';
import assert from 'node:assert';

Given('I open the login page', async function () {
  await this.page.goto(`https://practice.expandtesting.com/login`, {
    waitUntil: 'networkidle2'
  });
});

When('I login with username {string} and password {string}', async function (username, password) {
  await this.page.type('#username', username);
  await this.page.type('#password', password);
  await this.page.click('button[type="submit"]');
});

Then('I should see the secure area', async function () {
  await this.page.waitForSelector('.alert-success, .flash.success, h1, h2');

  const pageText = await this.page.evaluate(() => document.body.innerText);

  assert.ok(
    pageText.includes('You logged into a secure area') ||
    pageText.includes('Secure Area'),
    'Expected successful login message or secure area text'
  );

  console.log('✅ Login successful and secure area is visible');
});