import { expect,test } from "@playwright/test";
import { combineScreenshotsToPdf } from "../Helper/ScreenshotsToPdf";
import { loginSandiaPreProd,pilihMenuSandia } from "./loginSandiaProd";
import { Email,NoHP,NIK,NamaKonsumen,TglLahir } from "./GlobalDataSandiaPreProd";

test.skip(!!process.env.CI, 'Domain internal BAF, tidak bisa diakses dari GitHub-hosted runner')


let screenshotPaths : string[]=[]
let testStart : Date

test.beforeEach(async () =>{

    screenshotPaths = []
    testStart = new Date()

})


test.afterEach(async ({ page },testInfo) => {

 if (testInfo.status !== testInfo.expectedStatus) {
    try {
      const failShot = 'test-results/step-screenshots/GAGAL-akhir.png'
      await page.screenshot({ path: failShot })
      screenshotPaths.push(failShot)
    } catch { /* halaman sudah tertutup, lewati */ }
  }

  if (screenshotPaths.length === 0) return
  
    await combineScreenshotsToPdf(
      screenshotPaths,
      `test-results/report/${testInfo.title.replace(/\s+/g, '-')}.pdf`,
      {
        testName: testInfo.title,
        status: testInfo.status ?? 'unknown',
        startTime: testStart,
        environment: 'PreProd',
        menu: 'Simulasi Dana Syariah',
        scenario: 'Submit Simulasi Dana Syariah',
      }
    )

})


test('Order Dana Syariah', async({ page }) => {

test.setTimeout(180000)

'login dana syariah'
await loginSandiaPreProd(page)
await pilihMenuSandia(page,'DANA SYARIAH')

'klik list Order Internal'
const objTextListOrder = page.getByText('List Order Internal', { exact:true })
await expect(objTextListOrder).toBeVisible()
await objTextListOrder.click()

'validasi page'
const objTextListDataOrder = page.getByText('LIST DATA ORDER')
await expect(objTextListDataOrder).toBeVisible()
await page.waitForTimeout(1000)
let shot = 'test-results/step-screenshots/klik-Simulasi.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

'Tambah order'
const objTambahOrder = page.getByRole('button', { name: /Tambah Order/i })
await expect(objTambahOrder).toBeVisible()
await objTambahOrder.click()

'Nama Konsumen'

const objNamaKonsumen = page.locator('[name="Fullname"]')
await expect(objNamaKonsumen).toBeVisible()
await objNamaKonsumen.fill(NamaKonsumen())

'NIK'
const objNIK = page.locator('input[name="IdNo"]')
await expect(objNIK).toBeVisible()
await objNIK.fill(NIK())

'Tempat Lahir'
const tempat_Lahir = 'VANCOUVER'
const objTempatLahir = page.locator('[name="TempatLahir"]')
await page.waitForTimeout(3000)
await expect(objTempatLahir).toBeVisible()
await objTempatLahir.fill(tempat_Lahir)

'Tanggal Lahir'
//const tglLahir = '1985-09-01'
const objTanggalLahir = page.locator('[name="TanggalLahir"]')
await page.waitForTimeout(1000)
await expect(objTanggalLahir).toBeVisible()
await objTanggalLahir.fill(TglLahir())
shot = 'test-results/step-screenshots/tanggal-lahir.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

'Email'
const objEmail = page.locator('[name="Email1"]')
await expect(objEmail).toBeVisible()
await objEmail.fill(Email)
shot = 'test-results/step-screenshots/email.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

'No HP'
const objHP = page.locator('[name="Handphone1"]')
await expect(objHP).toBeVisible()
await objHP.fill(NoHP)

'No HP 2'
const NoHP2 = '0877876573764'
const objHP2 = page.locator('[name="Handphone2"]')
await expect(objHP2).toBeVisible()
await objHP2.fill(NoHP2)
  
'No HP 3'
const NoHP3 = '0877886573767'
const objHP3 = page.locator('[name="Handphone3"]')
await expect(objHP3).toBeVisible()
await objHP3.fill(NoHP3)
shot = 'test-results/step-screenshots/input-noHP3.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

'Alamat'
const Alamat = 'palm jumeirah'
const objAlamat = page.locator('[name="DomisiliAlamat"]')
await expect(objAlamat).toBeVisible()
await objAlamat.fill(Alamat)

'RT'
const RT = '004'
const objRT = page.getByRole('textbox', { name: 'RT' })
await expect(objRT).toBeVisible()
await objRT.fill(RT)

'RW'
const RW = '022'
const objRW = page.getByRole('textbox', { name: 'RW' })
await expect(objRW).toBeVisible()
await objRW.fill(RW)
await page.waitForTimeout(1000)
shot = 'test-results/step-screenshots/input-RW.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

'Provinsi'
const provinsi = 'DKI JAKARTA'
const objProvinsi = page.getByRole('textbox', { name: 'Provinsi' })
await expect(objProvinsi).toBeVisible()
await objProvinsi.pressSequentially(provinsi, { delay:50 })
await objProvinsi.press('ArrowDown')
await objProvinsi.press('Enter')

'Kota'
const kota = 'JAKARTA SELATAN'
const objKota = page.getByRole('textbox', { name: 'Kota' })
await expect(objKota).toBeVisible()
await objKota.pressSequentially(kota, { delay:50 })
await objKota.press('ArrowDown')
await objKota.press('Enter')

'Kecamatan'
const Kecamatan = 'CILANDAK'
const objKecamatan = page.getByRole('textbox', { name: /Kecamatan/i })
await expect(objKecamatan).toBeVisible()
await objKecamatan.pressSequentially(Kecamatan, { delay:50 })
await objKecamatan.press('ArrowDown')
await objKecamatan.press('Enter')

'kelurahan'
const kelurahan = 'CILANDAK BARAT'
const objKelurahan = page.getByRole('textbox', { name: 'Kelurahan/Desa' })
await expect(objKelurahan).toBeVisible()
await objKelurahan.pressSequentially(kelurahan, { delay:50 })
await page.waitForTimeout(1000)
await objKelurahan.press('ArrowDown')
await objKelurahan.press('Enter')
await page.waitForTimeout(1000)
shot = 'test-results/step-screenshots/select-kelurahan.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

'Cabang/Griya'
const cabang_Griya = 'DEPOK SYARIAH'
const objGriya = page.getByRole('textbox', { name: 'Cabang/Griya' })
await expect(objGriya).toBeVisible()
await objGriya.pressSequentially(cabang_Griya,{ delay:50 })
await objGriya.press('ArrowDown')
await objGriya.press('Enter')

'sumber aplikasi'
const sumber_Aplikasi = 'TELESALES'
const objSumber_aplikasi = page.getByRole('textbox', { name: 'Sumber Aplikasi' })
await expect(objSumber_aplikasi).toBeVisible()
await objSumber_aplikasi.pressSequentially(sumber_Aplikasi,{ delay:50 })
await objSumber_aplikasi.press('ArrowDown')
await objSumber_aplikasi.press('Enter')
await page.waitForTimeout(1000)
shot = 'test-results/step-screenshots/select-kelurahan.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

'Submit'
const objSubmit = page.getByRole('button', { name: 'Submit' })
await expect(objSubmit).toBeVisible()
await objSubmit.click()

'pop up konfirmasi'
const objTextSubmit_Data_Awal = page.getByText('Submit Data Awal', { exact: true })
const objOK = page.getByRole('button', { name: 'OK' })
await expect(objTextSubmit_Data_Awal).toBeVisible({ timeout:4000 })
await page.waitForTimeout(1000)
shot = 'test-results/step-screenshots/pop-up-konfirmasi.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)
await objOK.click()

'validasi sukses'
const objIconSukses = page.locator('div.swal-icon--success__ring')
const objTextSukses = page.locator('div.swal-text')
const objBtnOK = page.getByRole('button', { name: 'OK' })


try {
  await objIconSukses.waitFor({ state: 'visible', timeout: 10000 })
} catch {
  throw new Error('Object gagal ditemukan - icon sukses tidak muncul')
}

await page.waitForTimeout(1000)
shot = 'test-results/step-screenshots/validasi-sukses.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

'get no aplikasi'
await expect(objTextSukses).toBeVisible()
const fullText = await objTextSukses.innerText()
console.log('Full text:', fullText)

await expect(fullText).toMatch(/No Aplikasi\s*:\s*\S+/)
const noAplikasi = fullText.match(/No Aplikasi\s*:\s*(\S+)/)![1]
console.log('Nomor Aplikasi:', noAplikasi)

'klik OK'
await expect(objBtnOK).toBeVisible()
await objBtnOK.click()



})















