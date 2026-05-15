import {test,expect} from '@playwright/test';

test('open browswer', async({page}) => {

await page.goto('https://amazon.com')

const title = await page.title();

console.log(title);

})