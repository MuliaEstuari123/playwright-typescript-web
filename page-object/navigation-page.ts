import { expect, Page } from "@playwright/test";



export class NavigationPage {

    readonly page : Page

    constructor(page :Page){
        this.page = page

        
    }

    async formLayoutPage(){
        const objForms = this.page.getByText('Forms', { exact: true })
        const objFormLayout = this.page.getByText('Form Layouts', { exact: true })
        await expect(objForms).toBeVisible()
        await objForms.click()
        await expect(objFormLayout).toBeVisible()
        await objFormLayout.click()

    }

    async datePicker(){
        const objForms = this.page.getByText('Forms', { exact: true })
        const objDatePicker = this.page.getByRole('link', { name: 'Datepicker' })
        await expect(objForms).toBeVisible()
        await objForms.click()
        await expect(objDatePicker).toBeVisible()
        await objDatePicker.click()

    }

    async pushVoucher() {
        const objCandice = this.page.locator("//a[@href='#'][normalize-space()='']")
        const objPushVoucher = this.page.getByRole('link',{ name : 'Push Voucher' })
        await objCandice.scrollIntoViewIfNeeded()
        await expect(objCandice).toBeVisible()
        await objPushVoucher.click()
        await expect(objPushVoucher).toBeVisible()
        await objPushVoucher.click()

    }



}









