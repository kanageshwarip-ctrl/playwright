import {test,expect} from '@playwright/test';

test('Click and Navigate', async({page}) => {

await page.goto('https://the-internet.herokuapp.com')

await page.getByText('Checkboxes').click();

await expect(page.getByText('Checkboxes')).toBeVisible();

})