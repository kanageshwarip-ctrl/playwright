import {test,expect} from '@playwright/test';

test('search in goodle', async({page}) => {

await page.goto('https://www.google.com/')

await page.getByTitle('Search').fill('test');

await page.getByRole('button',{name:'Google Search'}).click();

await expect(page.getByText('Playwright')).toBeVisible();
})