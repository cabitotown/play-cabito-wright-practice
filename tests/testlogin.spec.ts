import {expect, test} from '@playwright/test';
import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';
import { homedir } from 'os';
import path from 'path';

dotenv.config({path:'./.env'}); // Load .env file

export default defineConfig({
  use: {
   baseURL: process.env.baseUrl || 'https://www.warframe.com/en/login',
  },
});

test('add-tc001 | Login test', async ({ page }) => {

  await page.goto('https://www.warframe.com/en/login');
  const username = process.env.USERNAME as string;
  const password = process.env.PASSWORD as string;

  
  //Locators for username, password and login button
  await page.getByRole('textbox', { name: 'Email Address' }).fill(username); // Replace with your actual username
  await page.getByRole('textbox', { name: 'Password' }).fill(password); // Replace with your actual password
  //await page.locator('#btnLogin').click();
  await page.locator('input[type="submit"]').click();

  // Expect to be redirected to the dashboard
  //await expect(page).toHaveURL('https://www.warframe.com/en');
  //await expect(page).toContainClass('');

  await expect(page.locator('body')).toContainClass('warframe_homepage lang-en logged-in loaded-in');
  //warframe_homepage lang-en logged-in loaded-in

});