import { expect,test } from "@playwright/test";
import { combineScreenshotsToPdf } from "../Helper/ScreenshotsToPdf";
import { loginSandiaPreProd, pilihMenuSandia } from "./loginSandiaProd";
import { Email, NIK,NoHP,NamaKonsumen,TglLahir} from "./GlobalDataSandiaPreProd";

test.skip(!!process.env.CI, 'Domain internal BAF, tidak bisa diakses dari GitHub-hosted runner')


let screenshotPaths: string[] = []
let testStart: Date

test.beforeEach(async () => {
  screenshotPaths = []
  testStart = new Date()
})

test.afterEach(async ({ page }, testInfo) => {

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

test('Simulasi Dana Syariah', async ({ page }) => {

test.setTimeout(180000)

'Login Dana Syariah'
await loginSandiaPreProd(page)
await pilihMenuSandia(page,'DANA SYARIAH')

'klik simulasi'
const objTextSimulasi = page.getByText('Simulasi', { exact:true })
await expect(objTextSimulasi).toBeVisible()
await objTextSimulasi.click()

'validasi page'
const objTextListDataSimulasi = page.getByText('LIST DATA SIMULASI', { exact: true })
await expect(objTextListDataSimulasi).toBeVisible()
await page.waitForTimeout(1000)
let shot = 'test-results/step-screenshots/klik-Simulasi.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

'klik add data simulasi'
const objBtnAddDataSimulasi = page.getByRole('button', { name:'Input Data Simulasi' })
await expect(objBtnAddDataSimulasi).toBeVisible()
await objBtnAddDataSimulasi.click()

'validasi page data simulasi'
const objText_AO_Griya = page.getByText('AO/Griya', { exact: true })
await expect(objText_AO_Griya).toBeVisible()
await page.waitForTimeout(1000)
shot = 'test-results/step-screenshots/Masuk-Input-Data-Simulasi.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

'select AO/Griya'
const AO_Griya = 'DEPOK SYARIAH'
const obj_AO_Griya = page.getByRole('textbox', { name: 'AO/Griya' })
await expect(obj_AO_Griya).toBeVisible()
await obj_AO_Griya.pressSequentially(AO_Griya,{ delay:50 })
await obj_AO_Griya.press('ArrowDown')
await obj_AO_Griya.press('Enter')

'Input NIK'
const objNIK = page.locator('[name="SimNik"]')
await expect(objNIK).toBeVisible()
await objNIK.fill(NIK())
shot = 'test-results/step-screenshots/Input-NIK.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

'Cek NIK'
const objCekNIK = page.getByRole('button', { name: 'Cek NIK' })
await expect(objCekNIK).toBeVisible()
await objCekNIK.click()

'validasi pop up NIK'
const objTextInformasi = page.getByText('Informasi', { exact: true })
const objOK = page.getByRole('button', { name: 'OK' })

if (await objTextInformasi.waitFor({ timeout : 8000 }).then(()=> true).catch(()=>false)) {
  await page.waitForTimeout(1000)
shot = 'test-results/step-screenshots/Pop-Up-Informasi-NIK.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)
await expect(objOK).toBeVisible()
await objOK.click()

} else{

  throw new Error('pop up informasi tidak muncul')
}

'Nama Calon Debitur'
const objNamaDebitur = page.locator('[name="SimNama"]')
await expect(objNamaDebitur).toBeVisible()
await objNamaDebitur.fill(NamaKonsumen())

'No HP'
const objNoHP = page.locator('[name="SimHandphone"]')
await expect(objNoHP).toBeVisible()
await objNoHP.fill(NoHP)
shot = 'test-results/step-screenshots/Input-No-HP.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

'Kepemilikan Rumah'
const Kepemilikan_Rumah = 'MILIK SENDIRI'
const objKepemilikan_Rumah = page.getByRole('textbox', { name:'Kepemilikan Rumah' })
await expect(objKepemilikan_Rumah).toBeVisible()
await objKepemilikan_Rumah.pressSequentially(Kepemilikan_Rumah, { delay:50 })
await page.waitForTimeout(1000)
await objKepemilikan_Rumah.press('ArrowDown')
await objKepemilikan_Rumah.press('Enter')

'Tipe Pencairan'
const tipePencairan = 'Cash'
const objTipePencairan = page.getByRole('textbox', { name :'Tipe Pencairan' })
await expect(objTipePencairan).toBeVisible()
await objTipePencairan.pressSequentially(tipePencairan,{ delay:50 })
await objTipePencairan.press('ArrowDown')
await page.waitForTimeout(1000)
await objTipePencairan.press('Enter')
shot = 'test-results/step-screenshots/Input-Tipe-Pencairan.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

'Status pekerjaan debitur'
const Status_Pekerjaan = 'PERMANENT'
const objStatus_Pekerjaan = page.getByRole('textbox', { name: 'Status Pekerjaan Debitur' })
await expect(objStatus_Pekerjaan).toBeVisible()
await objStatus_Pekerjaan.pressSequentially(Status_Pekerjaan, { delay:50 })
await objStatus_Pekerjaan.press('ArrowDown')
await page.waitForTimeout(1000)
await objStatus_Pekerjaan.press('Enter')

'Industry Type'
const industry_Type = 'REAL ESTATE'
const objIndustry_Type = page.getByRole('textbox', { name: 'Industry Type/Kode Bidang Usaha' })
await expect(objIndustry_Type).toBeVisible()
await objIndustry_Type.pressSequentially(industry_Type,{ delay:50 })
await objIndustry_Type.press('ArrowDown')
await page.waitForTimeout(1000)
await objIndustry_Type.press('Enter')

'Status STNK'
const Status_STNK = 'STNK Ada'
const objStatus_STNK = page.getByRole('textbox', { name: 'Status STNK/Pajak' })
await expect(objStatus_STNK).toBeVisible()
await objStatus_STNK.pressSequentially(Status_STNK,{ delay:50 })
await objStatus_STNK.press('ArrowDown')
await page.waitForTimeout(1000)
await objStatus_STNK.press('Enter')
shot = 'test-results/step-screenshots/Input-Status-STNK.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

'Status Faktur'
const status_Faktur = 'ADA'
const objStatus_Faktur = page.getByRole('textbox', { name: 'Status Faktur' })
const objListAda = page.locator('#react-select-12-option-0')
await objStatus_Faktur.scrollIntoViewIfNeeded()
await expect(objStatus_Faktur).toBeVisible()
await objStatus_Faktur.pressSequentially(status_Faktur,{ delay:50 })
await objListAda.click()


'Kepemilikan BPKB'
const kepemilikan_BPKB = 'SELF'
const objKepemilikan_BPKB = page.getByRole('textbox', { name: 'Kepemilikan BPKB' })
await expect(objKepemilikan_BPKB).toBeVisible()
await objKepemilikan_BPKB.pressSequentially(kepemilikan_BPKB, { delay:50 })
await objKepemilikan_BPKB.press('ArrowDown')
await page.waitForTimeout(1000)
await objKepemilikan_BPKB.press('Enter')

'Plat Nomor Unit'
const plat_Nomor_Unit = 'Dalam Kota'
const objPlat_Nomor_Unit = page.getByRole('textbox', { name: 'Plat Nomor Unit' })
await expect(objPlat_Nomor_Unit).toBeVisible()
await objPlat_Nomor_Unit.pressSequentially(plat_Nomor_Unit, { delay:50 })
await objPlat_Nomor_Unit.press('ArrowDown')
await page.waitForTimeout(1000)
await objPlat_Nomor_Unit.press('Enter')
shot = 'test-results/step-screenshots/Input-Status-STNK.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

'Program Marketing'
const program_marketing = 'BAF DASYAT'
const objProgram_marketing = page.getByRole('textbox', { name: 'Program Marketing' })
await expect(objProgram_marketing).toBeVisible()
await objProgram_marketing.pressSequentially(program_marketing,{ delay:50 })
await objProgram_marketing.press('ArrowDown')
await page.waitForTimeout(1000)
await objProgram_marketing.press('Enter')

'Sumber Aplikasi'
const sumber_aplikasi = 'BAF Employee'
const objSumber_aplikasi = page.getByRole('textbox', { name: 'Sumber Aplikasi' })
const objListBAFEmployee = page.locator('#react-select-16-option-1')
await expect(objSumber_aplikasi).toBeVisible()
await objSumber_aplikasi.pressSequentially(sumber_aplikasi, { delay:50 })
await objListBAFEmployee.click()

'Program'
const program = 'DANA SYARIAH FINANCING UNTUK KONSUMEN TELESALES NEW CUSTOMER (NEW MDD)'
const objProgram = page.locator('#SimProgramId')
await expect(objProgram).toBeVisible()
await objProgram.pressSequentially(program, { delay: 50 })

const objOptionProgram = page.locator('div[id*="-option-"]').filter({ hasText: program })
await expect(objOptionProgram).toBeVisible()
await objProgram.press('Enter')

'Brand Motor'
const brand_Motor = 'YAMAHA'
const objBrand_Motor = page.getByRole('textbox', { name: 'Brand Motor' })
await expect(objBrand_Motor).toBeVisible()
await objBrand_Motor.pressSequentially(brand_Motor, { delay: 50 })
await objBrand_Motor.press('ArrowDown')
await page.waitForTimeout(1000)
await objBrand_Motor.press('Enter')
await page.waitForTimeout(1000)
shot = 'test-results/step-screenshots/Input-Brand-Motor.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

'Type Unit'
const typeUnit = 'YAMAHA.AEROX'
const objTypeUnit = page.getByRole('textbox', { name: 'Type Unit' })
await expect(objTypeUnit).toBeVisible()
await objTypeUnit.pressSequentially(typeUnit,{ delay:50 })
await objTypeUnit.press('ArrowDown')
await page.waitForTimeout(1000)
await objTypeUnit.press('Enter')

'Series'
const series = 'YAMAHA.AEROX.NEW AEROX 155 VVA R PAINTING'
const objSeries = page.getByRole('textbox', { name: 'Series' })
await expect(objSeries).toBeVisible()
await objSeries.pressSequentially(series, { delay:50 })
await objSeries.press('ArrowDown')
await objSeries.press('Enter')

'Tahun'
const tahun = '2025'
const objTahun = page.getByRole('textbox', { name:'Tahun' })
await expect(objTahun).toBeVisible()
await objTahun.pressSequentially(tahun,{ delay:50 })
await objTahun.press('ArrowDown')
await objTahun.press('Enter')
await page.waitForTimeout(1000)
shot = 'test-results/step-screenshots/Input-Tahun.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

'Get Price'
const objGetPrice = page.getByRole('button', { name: 'Get Market Price' })
await expect(objGetPrice).toBeVisible()
await objGetPrice.click()

'validasi Success Get Price'
const objTextSuccessGetPrice = page.getByText('Berhasil mendapatkan market price', { exact: true })

if (await objTextSuccessGetPrice.waitFor({ timeout:6000 }).then(() => true).catch(()=> false)) {
    await page.waitForTimeout(1000)  
    shot = 'test-results/step-screenshots/Berhasil-Get-Price.png'
    await page.screenshot({ path: shot })
    screenshotPaths.push(shot)
    await objOK.click()

} else {
  throw new Error("Gagal Get Price")

}

'Calculate LTV'
const objCalculateLTV = page.getByRole('button', { name: 'Calculate LTV' })
await expect(objCalculateLTV).toBeVisible()
await objCalculateLTV.click()

'validasi success Get LTV'
const objTextSuccessGetLTV = page.getByText('Success Get Data Calculate LTV', { exact: true })

if (await objTextSuccessGetLTV.waitFor({ timeout:6000 }).then(() => true).catch(()=> false)) {
   await page.waitForTimeout(1000)   
   shot = 'test-results/step-screenshots/Berhasil-Get-LTV.png'
    await page.screenshot({ path: shot })
    screenshotPaths.push(shot)
    await objOK.click()

} else {
  throw new Error("Gagal Get LTV")

}

'Plafond'
const plafond = '12000000'
const objPlafond = page.locator('[name="SimPlafonLTV"]')
await expect(objPlafond).toBeVisible()
await objPlafond.fill(plafond)

'Tenor'
const tenor = '11'
const objTenor = page.locator('[name="SimTenor"]')
await expect(objTenor).toBeVisible()
await objTenor.fill(tenor)
shot = 'test-results/step-screenshots/Input-Tenor.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

'Calculatte Installment'
const objCalculateInstallment = page.getByRole('button', { name: 'Calculate Installment' })
await expect(objCalculateInstallment).toBeVisible()
await objCalculateInstallment.click()

'validasi Calculate installment'
const objTextCalculateAngsuran = page.getByText('Success Get Data Calculate Angsuran', { exact: true })

if (await objTextCalculateAngsuran.waitFor({ timeout:6000 }).then(()=>true).catch(()=>false)) {
    await page.waitForTimeout(1000) 
    shot = 'test-results/step-screenshots/Berhasil-Kalkuasi-Installment.png'
    await page.screenshot({ path: shot })
    screenshotPaths.push(shot)
    await objOK.click()

} else {

  throw new Error('gagal kalkulasi installment')
}

'klik Input data awal'
const objInputDataAwal = page.getByRole('button', { name: 'Input Data Awal' })
await expect(objInputDataAwal).toBeVisible()
await objInputDataAwal.click()

'pop up konfirmasi'
const objTextKonfirmSubmit = page.getByText('Submit Data Simulasi', { exact:true })

if(await objTextKonfirmSubmit.waitFor({ timeout:6000 }).then(()=>true).catch(()=>false)){
  await page.waitForTimeout(1000)  
  shot = 'test-results/step-screenshots/pop-up-konfirmasi.png'
    await page.screenshot({ path: shot })
    screenshotPaths.push(shot)
    await objOK.click()

} else{
  throw new Error('Tidak ada pop up konfirm')
}

'Validasi Success'
const objTextSuccessSimpan = page.getByText('Data Simulasi Berhasil Disimpan', { exact: true })

if(await objTextSuccessSimpan.waitFor({ timeout:6000 }).then(()=>true).catch(()=>false)){
  await page.waitForTimeout(1000)  
  shot = 'test-results/step-screenshots/Simulasi-Berhasil-Disimpan.png'
    await page.screenshot({ path: shot })
    screenshotPaths.push(shot)
    await objOK.click()

} else{
  throw new Error('Tidak ada pop up konfirm')
}

//================== Input Data Awal ==================//

'Tempat Lahir'
const tempat_Lahir = 'VANCOUVER'
const objTempatLahir = page.locator('[name="TempatLahir"]')
await page.waitForTimeout(3000)
await expect(objTempatLahir).toBeVisible()
await objTempatLahir.fill(tempat_Lahir)

'Tanggal Lahir'
//const tglLahir = '1983-09-01'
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
const objKecamatan = page.getByRole('textbox', { name: 'Kecamatan' })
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

'Validasi text Sumber Aplikasi'
const objTextSumberAplikasi = page.getByText('BAF Employee', { exact: true })
await expect(objTextSumberAplikasi).toBeVisible()

'Submit'
const objSubmit = page.getByRole('button', { name: 'Submit' })
await expect(objSubmit).toBeVisible()
await objSubmit.click()

'konfimasi submit'
const objTextSubmitData = page.getByText('Submit Data Awal', { exact: true })

if(await objTextSubmitData.waitFor({ timeout:6000 }).then(()=>true).catch(()=>false)){
  await page.waitForTimeout(1000)  
  shot = 'test-results/step-screenshots/pop-up-konfirmasi.png'
    await page.screenshot({ path: shot })
    screenshotPaths.push(shot)
    await expect(objOK).toBeVisible()
    await objOK.click()

} else{
  throw new Error('Tidak ada pop up konfirm')
}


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

await page.waitForTimeout(1000)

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


























