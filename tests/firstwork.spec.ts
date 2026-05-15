import {test,expect} from '@playwright/test'

test('Form Filling', async({page}) => {
    
await page.goto('https://testautomationpractice.blogspot.com/')

await page.getByPlaceholder('Enter Name').fill('dhivya');

await page.getByPlaceholder('Enter EMail').fill('dhivya@gmail.com');

await page.getByPlaceholder('Enter Phone').fill('8782375990');

await page.locator('#textarea').fill('coimbatore');

await page.locator('#female').click();

await page.locator('#sunday').click();

});