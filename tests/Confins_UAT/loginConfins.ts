import { expect,test,Page } from "@playwright/test";
import 'dotenv/config';

let urlConfins = 'http://172.16.6.58/CONFINS_R2_ARTEMIS/HTML5LoginX.aspx'
const Username = process.env.CONFINS_USERNAME!
const Password = process.env.CONFINS_PASSWORD!

export async function loginConfins(page : Page) {

    await test.step('open browser', async() => {
        await page.goto(urlConfins)
        await page.waitForTimeout(2000)
 
    })

    await test.step('validasi Login page', async () => {
    const objBtnLogin = page.locator('#lbLogin')
    if (await objBtnLogin.isVisible()) {
      await expect(objBtnLogin).toBeVisible()
    } else {
      console.log('btn login tidak tampil')
      throw new Error('login heading tidak di temukan')
    }
  });

  await test.step('input credential confins', async () => {
      const objInputUsername = page.locator('#txtUsername')
      await expect(objInputUsername).toBeVisible()
      await objInputUsername.fill(Username)
  
      const objInputPassword = page.locator('#txtPassword')
      await expect(objInputPassword).toBeVisible()
      await objInputPassword.fill(Password)
  
      const objBtnLogin = page.locator('#lbLogin')
      await expect(objBtnLogin).toBeVisible()
      await objBtnLogin.click()
    });


    
} 










