import { test,expect } from  "@playwright/test"
import { loginSandia,pilihMenuSandia } from "./loginSandia"
import { combineScreenshotsToPdf } from "../Helper/ScreenshotsToPdf"
import { error } from "console"


test ('Simulasi MMP SA', async({ page },testInfo) => {

test.skip(!!process.env.CI, 'Domain internal BAF, tidak bisa diakses dari GitHub-hosted runner')

test.setTimeout(90000)
let screenshotPaths: string[] = []
let testStart: Date

screenshotPaths = []
testStart = new Date()

'Login Sandia'
await loginSandia(page)
await pilihMenuSandia(page, 'MMP SA')

'klik menu simulasi'
const objSimulasi = page.getByRole('link', { name : 'Simulasi' })
await expect(objSimulasi).toBeVisible()
await objSimulasi.click()

'validasi page'
const objTextDataSimulasi = page.getByText('INPUT DATA SIMULASI')
await expect(objTextDataSimulasi).toBeVisible()
await page.waitForTimeout(1000)
let shot = 'test-results/step-screenshots/Masuk-Ke-Halaman-simulasi.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

'Jenis Barang'
const jenisBarang = 'DIPAN'
const objJenisBarang = page.getByRole('textbox', { name: 'Jenis Barang' })
await expect(objJenisBarang).toBeVisible()
await objJenisBarang.pressSequentially(jenisBarang, { delay:50 })
await objJenisBarang.press('ArrowDown')
await objJenisBarang.press('Enter')
shot = 'test-results/step-screenshots/select-jenis-barang.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

'Merk Barang'
const MerkBarang = 'BIGLAND'
const objMerkBarang = page.getByRole('textbox',{ name :'Merk Barang' })
await expect(objMerkBarang).toBeVisible()
await objMerkBarang.pressSequentially(MerkBarang,{ delay:50 })
await objMerkBarang.press('ArrowDown')
await objMerkBarang.press('Enter')
shot = 'test-results/step-screenshots/select-merk-barang.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

'Harga Barang'
const hargaBarang = '16500000'
const objHargaBarang = await page.locator('[name="HargaBarang"]')
await expect(objHargaBarang).toBeVisible()
await objHargaBarang.pressSequentially(hargaBarang, { delay : 50 })
await objHargaBarang.press('ArrowDown')
await objHargaBarang.press('Enter')
shot = 'test-results/step-screenshots/select-harga-barang.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

'klik cek tenor'
const objbtnTenor = page.getByRole('button', { name: 'Cek Tenor DP Tersedia' })
await expect(objbtnTenor).toBeVisible()
await objbtnTenor.click()

'validasi cek tenor success'
const objTextSuccessGetTenor = page.getByText('Sukses', { exact: true })
const objOK = page.getByRole('button', { name:'OK' })

if (await objTextSuccessGetTenor.waitFor({ timeout:4000 }).then(() => true).catch(() => false) ) {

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
const objPilihToko = page.getByRole('textbox', { name:'Pilih Toko' })
await expect(objPilihToko).toBeVisible()
await objPilihToko.pressSequentially(pilihToko, { delay:50 })
await objPilihToko.press('ArrowDown')
await objPilihToko.press('Enter')

'pilih Cabang'
const pilihCabang = 'BINTARO'
const objPilihCabang = page.getByRole('textbox', { name:'Pilih Cabang' })
const objListBintaro = page.locator('#react-select-5-option-7')
await expect(objPilihCabang).toBeVisible()
await objPilihCabang.pressSequentially(pilihCabang, { delay:50 })
await objListBintaro.click()


'Pilih Nama Program'
const NamaProgram = 'PNM FURNITURE PROD OFF'
const objNamaProgram = page.getByRole('textbox', { name: 'Pilih Nama Program' })
await expect(objNamaProgram).toBeVisible()
await objNamaProgram.pressSequentially(NamaProgram,{ delay:50 })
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
const objTambahan = page.getByRole('button', { name:'Tambahan' })
await expect(objTambahan).toBeVisible()
await objTambahan.click()

'validasi page'
const objTextTambahAsuransi = page.getByRole('heading', { name:'Tambah Asuransi' })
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
shot = 'test-results/step-screenshots/klik-Tambah-Asuransi.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

'Hitung angsuran'
const objHitungAngsuran = page.getByText('Hitung Angsuran', { exact: true })
await expect(objHitungAngsuran).toBeVisible()
await objHitungAngsuran.click()

'validasi hitung success'

const objKalkulasiSuccess = page.getByText('Kalkulasi Berhasil', { exact: true })

if (await objKalkulasiSuccess.waitFor({ timeout:4000 }).then(()=> true).catch(()=> false)) {

   shot = 'test-results/step-screenshots/Succes-Kalkulasi.png'
   await page.screenshot({ path: shot })
   screenshotPaths.push(shot)
   await objOK.click()


} else {

   shot = 'test-results/step-screenshots/Gagal-Kalkulasi.png'
   await page.screenshot({ path: shot })
   screenshotPaths.push(shot)
   await objOK.click()

  throw new error('Gagal Kalkulasi')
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
const NIK = '3173050506800020'
const objNIK = page.locator('[name="IdNo"]')
await expect(objNIK).toBeVisible()
await objNIK.fill(NIK)

'Cek NIK'
const objCekNIK = page.getByRole('button', { name: 'Cek NIK' })
await expect(objCekNIK).toBeVisible()
await objCekNIK.click()

'klik ok'
await expect(objOK).toBeVisible()
await objOK.click()

'Gelar depan konsumen'
const GelarKonsumen = 'MR'
const objKonsumen = page.locator('[name="NamaGelarDepan"]')
await expect(objKonsumen).toBeVisible()
await objKonsumen.fill(GelarKonsumen)

'Nama Konsumen'
const NamaKonsumen = 'Rachel'
const objNamaKonsumen = page.locator('[name="Fullname"]')
await expect(objNamaKonsumen).toBeVisible()
await objNamaKonsumen.fill(NamaKonsumen)

'Nama Lengkap Konsumen'
const NamaLengkapKonsumen = 'Rachel Theresia'
const objNamaLengkapKonsumen = page.locator('[name="NamaLengkap"]')
await expect(objNamaLengkapKonsumen).toBeVisible()
await objNamaLengkapKonsumen.fill(NamaLengkapKonsumen)

'Nama Gelar Belakang'
const NamaBelakangKonsumen = 'McCallister'
const objNamaBelakangKonsumen = page.locator('[name="NamaGelarBelakang"]')
await expect(objNamaBelakangKonsumen).toBeVisible()
await objNamaBelakangKonsumen.fill(NamaBelakangKonsumen)
shot = 'test-results/step-screenshots/input-Nama-Gelar-Belakang.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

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
const tglLahir = '1983-09-01'
const objTanggalLahir = page.locator('[name="TanggalLahir"]')
await expect(objTanggalLahir).toBeVisible()
await objTanggalLahir.fill(tglLahir)
shot = 'test-results/step-screenshots/Input-tanggal-lahir.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

'No HP 1'
const NoHP1 = '081233576018'
const objNoHP1 = page.locator('[name="Handphone1"]')
await expect(objNoHP1).toBeVisible()
await objNoHP1.fill(NoHP1)

'klik kirim kode verifikasi'
const objKodeVerifikasi = page.getByText('Kirim Kode Verifikasi', { exact: true })
await expect(objKodeVerifikasi).toBeVisible()
await objKodeVerifikasi.click()

'validasi succes kirim'
const objSuccessKirim = page.getByText('Kode verifikasi sudah terkirim ke konsumen', { exact: true })

if (await objSuccessKirim.waitFor({ timeout:4000 }).then(() => true).catch(() => false) ) {
    
    shot = 'test-results/step-screenshots/Succes-Submit-Simulasi.png'
    await page.screenshot({ path: shot })
    screenshotPaths.push(shot)
    await objOK.click()

} else {
    shot = 'test-results/step-screenshots/Gagal-Submit.png'
    await page.screenshot({ path: shot })
    screenshotPaths.push(shot)
    throw new error('Gagal Submit')

}

'No HP 2'
const NoHP2 = '087765543420'
const objNoHP2 = page.locator('[name="Handphone2"]')
await expect(objNoHP2).toBeVisible()
await objNoHP2.fill(NoHP2)

'No HP 3'
const NoHP3 = '087765843520'
const objNoHP3 = page.locator('[name="handphone3"]')
await expect(objNoHP3).toBeVisible()
await objNoHP3.fill(NoHP3)
shot = 'test-results/step-screenshots/Input-No-HP.png'
await page.screenshot({ path: shot })
screenshotPaths.push(shot)

 await combineScreenshotsToPdf(
    screenshotPaths,
    'test-results/report/Simulasi-MMP-SA.pdf',
    {
      testName: testInfo.title,
      status: testInfo.status ?? 'unknown',
      startTime: testStart,
      environment: 'UAT',
    }
  )

 

})



