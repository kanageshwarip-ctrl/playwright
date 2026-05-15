import {test,expect} from '@playwright/test';

test('Click and Navigate', async({page}) => {

await page.goto('https://facebook.com')

await page.screenshot({path : 'tests/Practice/screen.png'});

})