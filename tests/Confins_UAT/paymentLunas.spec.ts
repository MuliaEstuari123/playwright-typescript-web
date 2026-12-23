import { expect,test } from "@playwright/test";
import { combineScreenshotsToPdf } from "../Helper/ScreenshotsToPdf";
import { loginConfins } from "./loginConfins";


const testStart = new Date()

test('payment lunas', async ({ page },testInfo) => {

test.skip(!!process.env.CI, 'Domain internal BAF, tidak bisa diakses dari GitHub-hosted runner')

test.setTimeout(90000)
const screenshotPaths: string[] = []

'login confins'
await loginConfins(page)

let shot = 'test-results/step-screenshots/Dashborad-Confins .png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)



shot = 'test-results/step-screenshots/Masuk-ke-input-simulasi .png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)



await combineScreenshotsToPdf(
    screenshotPaths,
    'test-results/report/Confins-Payment-Lunas.pdf',
    {
      testName: testInfo.title,
      status: testInfo.status ?? 'unknown',
      startTime: testStart,
      environment: 'UAT',
    }
  )


})









