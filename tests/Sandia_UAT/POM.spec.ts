
import { test,expect } from "@playwright/test";
import { NavigationPage } from "../../page-object/navigation-page";
import { FormPage } from "../../page-object/form-page"
import { LoginFunction } from "../../page-object/login-page";




test.beforeEach('open url', async({ page }) => {

//const url = 'https://playground.bondaracademy.com/'

//const Url2 = 'http://sandia-panel-baf-uat.apps.cntrdev.bussan.co.id/'

const Url3 = 'https://bosswebapp-uat.bussan.co.id/'

await page.goto(Url3)


})

test('form Layout', async ({ page }) => {

const navigationTo = new NavigationPage(page)
const formTo = new FormPage(page)
await navigationTo.formLayoutPage()
await formTo.inlineForm()


})


// test('Date Picker',async ({ page }) => {

// const navigationTo = new NavigationPage(page)

// await navigationTo.datePicker()

// })


test('Login BOSS', async({ page }) => {

const actionTO = new LoginFunction(page)

await actionTO.loginHDLManager('hdlmanager','Bussan100000!')




})
















