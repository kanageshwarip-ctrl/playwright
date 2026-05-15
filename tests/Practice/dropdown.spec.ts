import {test , expect} from '@playwright/test'

test('alert verification', async ({page}) => {

await page.goto('https://letcode.in/dropdowns');

const opt = await page.locator('#lang');

 await page.waitForTimeout(2000);

await opt.selectOption({ index: 3 });

 await page.waitForTimeout(2000);

 await opt.selectOption({ label : 'Python' });

 await page.waitForTimeout(2000);

  await opt.selectOption({ value  : 'sharp' });

 await page.waitForTimeout(2000);

 const all = await opt.allTextContents();

 console.log(all);
 console.log(all.length);
  
 //for of to print values 
const superher = await page.locator('#superheros').allTextContents();

 for (const item of superher){
    console.log(item);
 } 
});



