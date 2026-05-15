import {test,expect} from '@playwright/test';

test('search in goodle', async({page}) => {

await page.goto('https://the-internet.herokuapp.com/login')

await page.getByLabel('Username').fill('tomsmith');

await page.getByLabel('Password').fill('SuperSecretPassword!');

await page.locator('.radius').click();

await expect(page.getByText('You logged into a secure area!')).toBeVisible();

})