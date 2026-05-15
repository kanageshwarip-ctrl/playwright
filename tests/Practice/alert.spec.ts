import {test , expect} from '@playwright/test'

test('alert verification', async ({page}) => {

await page.goto('https://letcode.in/alert');

//Listen to event 
page.on('dialog',async (dialog) => {
    await dialog.accept();

});

 await page.click('#accept');
});

test('Dismiss alert', async ({page}) => {

await page.goto('https://letcode.in/alert');

//Listen to event 
page.on('dialog',async (dialog) => {
    console.log(dialog.message());
    await dialog.dismiss();
});
 await page.click('#confirm');
});

test('Prompt verification', async ({page}) => {

await page.goto('https://letcode.in/alert');

//Listen to event 
page.on('dialog',async (dialog) => {
        console.log(dialog.message());
        await dialog.accept('dhivya');
});
 await page.click('#prompt');
});

test('Sweet Alert', async({page}) =>{

await page.goto('https://letcode.in/alert');

await page.locator('#modern').click();

await expect(page.getByText('Modern Alert - Some people address me as sweet alert as well')).toBeVisible();

await page.waitForTimeout(3000);

await page.locator('.modal-close.is-large').click();

});

