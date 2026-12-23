import { expect,Page } from "@playwright/test";


export class FormPage {

    readonly page : Page

    constructor(page : Page) {

    this.page = page

    }

    async inlineForm() {
    
      const name = 'Raisa'
      const email = 'andriana@gmail.com'
      const objName =  this.page.getByRole('textbox', { name: 'Jane Doe' })
      const objEmail = this.page.locator('form.form-inline.ng-untouched.ng-pristine.ng-valid').locator('input').nth(1)
      await expect(objName).toBeVisible()
      await objName.fill(name)
      await expect(objEmail).toBeVisible()
      await objEmail.fill(email)
    

    }


}












