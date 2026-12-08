import {test,expect} from '@playwright/test'

test('validate the test login',async({page})=>{
    await page.goto('https://practicetestautomation.com/practice-test-login/')

    await page.locator('[id="username"]').fill('student')

    await page.locator('[id="password"]').fill('Password123')

    await page.locator('[id="submit"]').click()
    await page.pause()
})