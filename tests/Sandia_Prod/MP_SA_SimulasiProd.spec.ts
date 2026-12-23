import { expect, test } from "@playwright/test";
import { combineScreenshotsToPdf } from "../Helper/ScreenshotsToPdf";
import { loginSandiaPreProd, pilihMenuSandia } from "./loginSandiaProd";
import { Email,NIK, NoHP, UrlConsentLetter,NamaKonsumen,TglLahir } from "./GlobalDataSandiaPreProd";
import { getLatestOtp } from '../Helper/getOTPSandia'
import { getPasswordConsent } from '../Helper/getPasswordConsent'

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
      menu: 'Simulasi MP SA',
      scenario: 'Submit Data Simulasi MP',
    }
  )
})


test('Simulasi MP SA', async ({ page, context }) => {

test.setTimeout(180000)

'login MP SA'
await loginSandiaPreProd(page)
await pilihMenuSandia(page, "MP SA")

'klik simulasi'
const objSimulasi = page.getByRole('link', { name: 'Simulasi' })
await expect(objSimulasi).toBeVisible()
await objSimulasi.click()

'validasi page Data Simulasi'
const objtextDataSimulasi = page.getByText('INPUT DATA SIMULASI', { exact: true })
await expect(objtextDataSimulasi).toBeVisible()
await page.waitForTimeout(1000)
let shot = 'test-results/step-screenshots/klik-Simulasi.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

'select Jenis Barang'
const JenisBarang = 'DIPAN'
const objJenisBarang = page.getByRole('textbox', { name: 'Jenis Barang' })
await expect(objJenisBarang).toBeVisible()
await page.waitForTimeout(2000)
await objJenisBarang.pressSequentially(JenisBarang, { delay: 50 })
await objJenisBarang.press('ArrowDown')
await objJenisBarang.press('Enter')
await page.waitForTimeout(1000)
shot = 'test-results/step-screenshots/select-Jenis-Barang.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

'Merk Barang'
const MerkBarang = 'BIGLAND'
const objMerkBarang = page.getByRole('textbox', { name: 'Merk Barang' })
await expect(objMerkBarang).toBeVisible()
await objMerkBarang.pressSequentially(MerkBarang, { delay: 50 })
await page.waitForTimeout(2000)
const objBigland = page.locator('#react-select-3-option-2')
await expect(objBigland).toBeVisible()
await objBigland.click()

shot = 'test-results/step-screenshots/select-Merk-Barang.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

'Harga Barang'
const HargaBarang = '2000000'
const objHargaBarang = page.locator('[name="HargaBarang"]')
await expect(objHargaBarang).toBeVisible()
await objHargaBarang.fill(HargaBarang)

shot = 'test-results/step-screenshots/select-Harga-Barang.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

'cek tenor DP Tersedia'
const objtenorDPTersedia = page.getByText('Cek Tenor DP Tersedia', { exact: true })
await expect(objtenorDPTersedia).toBeVisible()
await objtenorDPTersedia.click()

'validasi DP tenor success'

const objTextSuccessGetTenor = page.getByText('Sukses', { exact: true })
const objOK = page.getByRole('button', { name: 'OK' })

if (await objTextSuccessGetTenor.waitFor({ timeout: 6000 }).then(() => true).catch(() => false)) {
    await page.waitForTimeout(1000)  
    shot = 'test-results/step-screenshots/Succes-Get-Tenor.png'
    await page.screenshot({ path: shot })
    screenshotPaths.push(shot)
    await objOK.click()

} else {

    shot = 'test-results/step-screenshots/Failed-Get-Tenor.png'
    await page.screenshot({ path: shot })
    screenshotPaths.push(shot)

    throw new Error('Gagal get Tenor: text "Success" tidak muncul')

}

'pilih Toko'
const pilihToko = '01000398 - PT MATAHARI PUTRA PRIMA, TBK'
const objPilihToko = page.getByRole('textbox', { name: 'Pilih Toko' })
await expect(objPilihToko).toBeVisible()
await objPilihToko.pressSequentially(pilihToko, { delay: 50 })
await objPilihToko.press('ArrowDown')
await objPilihToko.press('Enter')

'pilih Cabang'
const pilihCabang = 'BINTARO'
const objPilihCabang = page.getByRole('textbox', { name: 'Pilih Cabang' })
const objListBintaro = page.locator('#react-select-5-option-1')
await expect(objPilihCabang).toBeVisible()
await objPilihCabang.pressSequentially(pilihCabang, { delay: 50 })
await objListBintaro.click()

'Pilih Nama Program'
const NamaProgram = 'PMB FURNITURE BAF EXPO V5'
const objNamaProgram = page.getByRole('textbox', { name: 'Pilih Nama Program' })
await expect(objNamaProgram).toBeVisible()
await objNamaProgram.pressSequentially(NamaProgram, { delay: 50 })
await objNamaProgram.press('ArrowDown')
await objNamaProgram.press('Enter')

'Tenor'
const tenor = '9 Bulan'
const objTenor = page.getByRole('textbox', { name: 'Tenor' })
await objTenor.scrollIntoViewIfNeeded()
await expect(objTenor).toBeVisible()
await objTenor.fill(tenor)
await objTenor.press('ArrowDown')
await objTenor.press('Enter')
shot = 'test-results/step-screenshots/select-Tenor.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

'uang muka'
const uangMuka = '40'
const objUangMuka = page.getByRole('textbox', { name: 'Uang Muka' })
await expect(objUangMuka).toBeVisible()
await objUangMuka.fill(uangMuka)
shot = 'test-results/step-screenshots/select-Uang-Muka.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

'klik Tambahan'
const objTambahan = page.getByRole('button', { name: 'Tambahan' })
await expect(objTambahan).toBeVisible()
await objTambahan.click()

'validasi page'
const objTextTambahAsuransi = page.getByRole('heading', { name: 'Tambah Asuransi' })
await expect(objTextTambahAsuransi).toBeVisible()
await page.waitForTimeout(1000)
shot = 'test-results/step-screenshots/klik-Tambah-Asuransi.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

'klik submit'
const objSubmitAsuransi = page.locator("//button[contains(text(),'Submit')]")
await expect(objSubmitAsuransi).toBeVisible()
await objSubmitAsuransi.scrollIntoViewIfNeeded()
await objSubmitAsuransi.click()
await page.waitForTimeout(1000)
shot = 'test-results/step-screenshots/Submit-Tambah-Asuransi.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

'Hitung angsuran'
const objHitungAngsuran = page.getByText('Hitung Angsuran', { exact: true })
await expect(objHitungAngsuran).toBeVisible()
await objHitungAngsuran.click()

'validasi hitung success'

const objKalkulasiSuccess = page.getByText('Kalkulasi Berhasil', { exact: true })

if (await objKalkulasiSuccess.waitFor({ timeout: 4000 }).then(() => true).catch(() => false)) {
    await page.waitForTimeout(1000)
   shot = 'test-results/step-screenshots/Succes-Kalkulasi.png'
   await page.screenshot({ path: shot })
   screenshotPaths.push(shot)
   await objOK.click()


} else {

   shot = 'test-results/step-screenshots/Gagal-Kalkulasi.png'
   await page.screenshot({ path: shot })
   screenshotPaths.push(shot)
   await objOK.click()

   throw new Error('Gagal Kalkulasi')
}

'Ajukan Sekarang'
const objAjukanSekarang = page.getByRole('button', { name: 'Ajukan Sekarang' })
await expect(objAjukanSekarang).toBeVisible()
await objAjukanSekarang.click()

'Model Barang'
const ModelBarang = 'DIPAN'
const objModelBarang = page.locator('[name="Model"]')
await expect(objModelBarang).toBeVisible()
await objModelBarang.fill(ModelBarang)

'Ukuran Barang'
const UkuranBarang = 'BESAR'
const objUkuranBarang = page.locator('[name="Ukuran"]')
await expect(objUkuranBarang).toBeVisible()
await objUkuranBarang.fill(UkuranBarang)

'Warna Barang'
const WarnaBarang = 'HITAM'
const objWarnaBarang = page.locator('[name="Warna"]')
await expect(objWarnaBarang).toBeVisible()
await objWarnaBarang.fill(WarnaBarang)

'NIK KTP'
const objNIK = page.locator('[name="IdNo"]')
await expect(objNIK).toBeVisible()
await objNIK.fill(NIK())

'Cek NIK'
const objCekNIK = page.getByRole('button', { name: 'Cek NIK' })
await expect(objCekNIK).toBeVisible()
await objCekNIK.click()

'klik ok'
await expect(objOK).toBeVisible()
await objOK.click()

'Nama Konsumen'
const objNamaKonsumen = page.locator('[name="Fullname"]')
await expect(objNamaKonsumen).toBeVisible()
await objNamaKonsumen.fill(NamaKonsumen())

'Nama Ibu Kandung'
const NamaIbuKandung = 'Diandra'
const objNamaIbuKandung = page.locator('[name="NamaIbuKandung"]')
await expect(objNamaIbuKandung).toBeVisible()
await objNamaIbuKandung.fill(NamaIbuKandung)
shot = 'test-results/step-screenshots/input-Nama-Ibu-Kandung.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

'Tempat Lahir'
const TempatLahir = 'Island Girl'
const objTempatLahir = page.locator('[name="TempatLahir"]')
await expect(objTempatLahir).toBeVisible()
await objTempatLahir.fill(TempatLahir)

'Tanggal Lahir'
//const tglLahir = '1983-09-01'
const objTanggalLahir = page.locator('[name="TanggalLahir"]')
await expect(objTanggalLahir).toBeVisible()
await objTanggalLahir.fill(TglLahir())
shot = 'test-results/step-screenshots/Input-tanggal-lahir.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

'No HP 1'
const objNoHP1 = page.locator('[name="Handphone1"]')
await expect(objNoHP1).toBeVisible()
await objNoHP1.fill(NoHP)

'klik kirim kode verifikasi'
const objKodeVerifikasi = page.getByText('Kirim Kode Verifikasi', { exact: true })
await expect(objKodeVerifikasi).toBeVisible()
await objKodeVerifikasi.click()

'Get OTP'
await page.waitForTimeout(5000)   // kasih waktu SMS masuk ke log
const msisdn = NoHP.replace(/^0/, '62')   // di DB formatnya 62xxx
const otp = await getLatestOtp(msisdn)
console.log('OTP:', otp)
if (!otp) throw new Error('OTP tidak ditemukan di SMSOTP_LOG untuk ' + msisdn)


'validasi succes kirim'
const objSuccessKirim = page.getByText('Kode verifikasi sudah terkirim ke konsumen', { exact: true })

if (await objSuccessKirim.waitFor({ timeout: 4000 }).then(() => true).catch(() => false)) {
    await page.waitForTimeout(1000)
    shot = 'test-results/step-screenshots/Succes-Kirim-Kode.png'
    await page.screenshot({ path: shot })
    screenshotPaths.push(shot)
    await objOK.click()

} else {
    shot = 'test-results/step-screenshots/Gagal-kirim-kode.png'
    await page.screenshot({ path: shot })
    screenshotPaths.push(shot)
    throw new Error('Gagal kirim')

}

'No HP 2'
const NoHP2 = '087765543420'
const objNoHP2 = page.locator('[name="Handphone2"]')
await expect(objNoHP2).toBeVisible()
await objNoHP2.fill(NoHP2)

'No HP 3'
const NoHP3 = '087765843520'
const objNoHP3 = page.locator('[name="Handphone3"]')
await expect(objNoHP3).toBeVisible()
await objNoHP3.fill(NoHP3)
shot = 'test-results/step-screenshots/Input-No-HP.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

'Email'
const objEmail = page.locator('[name="Email1"]')
await expect(objEmail).toBeVisible()
await objEmail.fill(Email)

'validasi email'
const objValidasiEmail = page.getByText('Validasi Email', { exact: true })
await expect(objValidasiEmail).toBeVisible()
await objValidasiEmail.click()

'validasi email success'
const objEmailSuccess = page.getByText('Email yang dimasukkan valid', { exact: true })

if (await objEmailSuccess.waitFor({ timeout: 5000 }).then(() => true).catch(() => false)) {
    await page.waitForTimeout(1000)
    shot = 'test-results/step-screenshots/Success-Validasi-Email.png'
    await page.screenshot({ path: shot })
    screenshotPaths.push(shot)
    await objOK.click()

} else {

    shot = 'test-results/step-screenshots/Gagal-validasi-Email.png'
    await page.screenshot({ path: shot })
    screenshotPaths.push(shot)
    throw new Error('Gagal validasi email')

}

'isi otp'
const objInputOtp = page.locator('[name="OTP"]')
await expect(objInputOtp).toBeVisible()
await objInputOtp.fill(otp)

'verifikasi OTP'
const objVerifikasiKode = page.getByText('Validasi Kode Verifikasi', { exact: true })
await expect(objVerifikasiKode).toBeVisible()
await objVerifikasiKode.click()

'validasi otp benar'
const objTextKodebenar = page.getByText('Kode verifikasi sudah benar', { exact: true })

if (await objTextKodebenar.waitFor({ timeout: 5000 }).then(() => true).catch(() => false)) {
    await page.waitForTimeout(1000)
    shot = 'test-results/step-screenshots/Success-Verifikasi-otp.png'
    await page.screenshot({ path: shot })
    screenshotPaths.push(shot)
    await objOK.click()


} else {

    shot = 'test-results/step-screenshots/Gagal-verifikasi-otp.png'
    await page.screenshot({ path: shot })
    screenshotPaths.push(shot)
    throw new Error('Gagal verifikasi otp')

}


'Sumber aplikasi'
const sumber_Aplikasi = 'REGULER'
const objSumberAplikasi = page.getByRole('textbox', { name: 'Sumber Aplikasi' })
await expect(objSumberAplikasi).toBeVisible()
await objSumberAplikasi.pressSequentially(sumber_Aplikasi, { delay: 50 })
await page.waitForTimeout(1000)
await objSumberAplikasi.press('ArrowDown')
await objSumberAplikasi.press('Enter')
shot = 'test-results/step-screenshots/Select-Sumber-Aplikasi.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

'Rekomendasi SA'
const rekomendasiSA = 'Kategori 1'
const objRekomendasiSA = page.getByRole('textbox', { name: 'Rekomendasi SA' })
await expect(objRekomendasiSA).toBeVisible()
await objRekomendasiSA.pressSequentially(rekomendasiSA, { delay: 50 })
await page.waitForTimeout(1000)
await objRekomendasiSA.press('ArrowDown')
await objRekomendasiSA.press('Enter')
shot = 'test-results/step-screenshots/Select-Rekomendasi-SA.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

'Simpan'
const objSimpan = page.getByRole('button', { name: 'Simpan' })
await expect(objSimpan).toBeVisible()
await objSimpan.click()

'konfirmasi pop up'
const objTextSubmitData = page.getByText('Submit Data Draft', { exact: true })
await expect(objTextSubmitData).toBeVisible()
shot = 'test-results/step-screenshots/konfirmasi-pop-up.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)
await objOK.click()
await page.waitForTimeout(3000)
shot = 'test-results/step-screenshots/klik-OK.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

'get password consent letter'
await page.waitForTimeout(5000)
const passwordConsent = await getPasswordConsent('muliaestuari@gmail.com')
if (!passwordConsent) throw new Error('Password consent letter tidak ditemukan di DB')

'open Web Consent Letter (tab baru)'
const consentPage = await context.newPage()
await consentPage.goto(UrlConsentLetter)

'validasi page consent letter'
const objTextConsentLetter = consentPage.getByText('Consent Letter BAF', { exact: true })

if (await objTextConsentLetter.waitFor({ timeout: 5000 }).then(() => true).catch(() => false)) {
   await page.waitForTimeout(1000)
   const objPassword = consentPage.locator('[name="password"]')
   await expect(objPassword).toBeVisible()
   await objPassword.fill(passwordConsent)
   shot = 'test-results/step-screenshots/input-password.png'
   await consentPage.screenshot({ path: shot })
   screenshotPaths.push(shot)

   const objLogin = consentPage.getByRole('button', { name: 'Log in' })
   await expect(objLogin).toBeVisible()
   await objLogin.click()

} else {
   shot = 'test-results/step-screenshots/Gagal-buka-consent-letter.png'
   await consentPage.screenshot({ path: shot })
   screenshotPaths.push(shot)
   throw new Error('gagal masuk consent letter')
}

const objHeadingPersetujuan = consentPage.getByRole('heading', { name: 'LEMBAR PERSETUJUAN KONSUMEN' })

if (await objHeadingPersetujuan.waitFor({ timeout: 5000 }).then(() => true).catch(() => false)) {
   await page.waitForTimeout(1000)
   shot = 'test-results/step-screenshots/Berhasil-login-consent-letter.png'
   await consentPage.screenshot({ path: shot })
   screenshotPaths.push(shot)

   'check term condition'
   const objCheckTerm = consentPage.locator('[name="checkTerms"]')
   await expect(objCheckTerm).toBeVisible()
   await objCheckTerm.check()
   await expect(objCheckTerm).toBeChecked()

   'klik ya'
   const objYa = consentPage.getByRole('button', { name: 'Ya' })
   await objYa.scrollIntoViewIfNeeded()
   await expect(objYa).toBeVisible()
   shot = 'test-results/step-screenshots/Klik-YA.png'
   await consentPage.screenshot({ path: shot })
   screenshotPaths.push(shot)
   await objYa.click()

   'validasi persetujuan berhasil'
   const objTextBerhasil = consentPage.getByText('Lembar persetujuan berhasil disimpan', { exact: true })
   await consentPage.waitForTimeout(2000)
   await expect(objTextBerhasil).toBeVisible()
   shot = 'test-results/step-screenshots/Persetujuan-Berhasil.png'
   await consentPage.screenshot({ path: shot })
   screenshotPaths.push(shot)

   const objOKConsent = consentPage.getByRole('button', { name: 'OK' })
   await expect(objOKConsent).toBeVisible()
   await objOKConsent.click()

   await consentPage.close()
   await page.bringToFront()

} else {
   shot = 'test-results/step-screenshots/Gagal-login-consent-letter.png'
   await consentPage.screenshot({ path: shot })
   screenshotPaths.push(shot)
   throw new Error('gagal login consent letter')
}

'Submit'
const objSubmit = page.getByRole('button', { name: 'Submit' })
await expect(objSubmit).toBeVisible()
await objSubmit.click()

'Konfirmasi pop up submit'
const objtextKonfirmasiSubmit = page.getByText('Submit Data', { exact: true })
await expect(objtextKonfirmasiSubmit).toBeVisible()
await page.waitForTimeout(1000)
shot = 'test-results/step-screenshots/konfirmasi-pop-up-Submit.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)
await objOK.click()
await page.waitForTimeout(3000)
shot = 'test-results/step-screenshots/Success-Submit.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)


})