import { Given, When, Then } from '@cucumber/cucumber';
import assert from 'node:assert';

Given('I open the form validation page', async function () {
  await this.page.goto(`https://practice.expandtesting.com/form-validation`, {
    waitUntil: 'networkidle2'
  });
});

When('I fill the form with valid data', async function () {
// await this.page.type('input[name="ContactName"]', 'Test User');

  await this.page.click('input[name="ContactName"]');
  await this.page.keyboard.down('Control');
  await this.page.keyboard.press('A');
  await this.page.keyboard.up('Control');
  await this.page.keyboard.press('Backspace');

  await this.page.type('input[name="ContactName"]', 'Test User');
  
  await this.page.type('input[name="contactnumber"]', '012-3456789');
  await this.page.type('input[name="pickupdate"]', '2026-06-15');

  await this.page.select('select[name="payment"]', 'cash on delivery');
});

When('I submit the form', async function () {
  await this.page.click('button[type="submit"]');
});

Then('the form should show a success message', async function () {
  await this.page.waitForSelector('.alert, .alert-success, h1, h2, body');

  const pageText = await this.page.evaluate(() => document.body.innerText);

  assert.ok(
    pageText.toLowerCase().includes('thank') ||
    pageText.toLowerCase().includes('success') ||
    pageText.toLowerCase().includes('received'),
    'Expected success message after submitting form'
  );

  console.log('✅ Form sent successfully and success message was displayed');
});