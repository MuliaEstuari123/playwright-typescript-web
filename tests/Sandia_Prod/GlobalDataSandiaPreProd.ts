export const NoHP = '087783876204'
export const Email = 'MULIAESTUARI@GMAIL.COM'
export const UrlConsentLetter = 'https://baf-web-baf-preprod.apps.cntrdev.bussan.co.id/consent-letter'

export function NIK() {
  const prefix = '31830545068'
  const randomAngka = Array.from({ length: 5 }, () => Math.floor(Math.random() * 10)).join('')                                                                            
  return prefix + randomAngka
}

export function NamaKonsumen(){

const randomHuruf = Array.from({ length: 4 }, () =>
  String.fromCharCode(65 + Math.floor(Math.random() * 26))
).join('')

const NamaKonsumen = `Rachel ${randomHuruf}` 

return NamaKonsumen    
}


export function TglLahir() {
  const tanggal = String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')
  return `1985-09-${tanggal}` 
}


