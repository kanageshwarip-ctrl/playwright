import {test,expect} from '@playwright/test'

test('open chrome', async ({page}) => {
await page.goto('https://www.google.com');
})