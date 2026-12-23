import { Page,expect } from "@playwright/test";
import { TIMEOUT } from "dns";


export class LoginFunction{

readonly page : Page

constructor(page : Page){
this.page = page

}

async loginHDLManager(username : string, password: string){

const objUsername = this.page.getByRole('textbox', { name: 'Username' })
await expect(objUsername).toBeVisible({ timeout: 15000 })
await objUsername.fill(username)


const objPassword = this.page.getByPlaceholder('Password')
await expect(objPassword).toBeVisible()
await objPassword.fill(password)

const objBtnLogin = this.page.locator('button.mb-3.w-100.btn.btn-master.btn-sm')
await expect(objBtnLogin).toBeVisible()
await objBtnLogin.click()



}



}

