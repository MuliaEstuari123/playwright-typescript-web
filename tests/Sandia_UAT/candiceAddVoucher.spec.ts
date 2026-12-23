import { test,expect,Page,TestInfo } from '@playwright/test';
import { combineScreenshotsToPdf } from '../Helper/ScreenshotsToPdf';
import { loginSandia,pilihMenuSandia } from './loginSandia';
import { NavigationPage } from '../../page-object/navigation-page';


 let screenshotPaths: string[] = []
 let testStart: Date

 async function capture(page: Page, testInfo: TestInfo, name: string) {
     const slug = testInfo.title.replace(/\s+/g, '-')
     const path = `test-results/test-screenshot/${slug}/${name}.png`
     await page.screenshot({ path })
     screenshotPaths.push(path)
   }


test.beforeEach(async ({ page }, testInfo) => {

test.setTimeout(90000)
 screenshotPaths = []
 testStart = new Date()

await loginSandia(page)
await pilihMenuSandia(page, 'CANDICE')


})

test.afterEach(async ({}, testInfo) => {
    await combineScreenshotsToPdf(
      screenshotPaths,
      `test-results/report/${testInfo.title.replace(/\s+/g, '-')}.pdf`,
      {
        testName: testInfo.title,
        status: testInfo.status ?? 'unknown',
        startTime: testStart,
        environment: 'UAT',
      }
    )
  })



test('Push Voucher', async ({ page },testInfo) => {

 screenshotPaths = []
 testStart = new Date()

test.skip(!!process.env.CI, 'Domain internal BAF, tidak bisa diakses dari GitHub-hosted runner')


// const navigationTo = new NavigationPage(page)
// await navigationTo.pushVoucher()

    const objCandice = page.locator("//a[@class='nav-link nav-dropdown-toggle']//i[@class='nav-icon fa fa-barcode']")
    const objPushVoucher = page.getByRole('link',{ name : 'Push Voucher' })
    await objCandice.scrollIntoViewIfNeeded()
    await page.waitForTimeout(1000)
    await expect(objCandice).toBeVisible()
    await objPushVoucher.click()
    await expect(objPushVoucher).toBeVisible()
    await objPushVoucher.click()

    await capture(page, testInfo, 'Pilih-Push-Voucher')


})




















