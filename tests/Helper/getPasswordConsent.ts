import sql from 'mssql'
import dotenv from 'dotenv'
dotenv.config({ path : '.env.local' })

const config : sql.config = {

server : process.env.DB_HOST_CONSENT!,
port : Number(process.env.DB_PORT_CONSENT),
user : process.env.DB_USER_CONSENT!,
password : process.env.DB_PASSWORD_CONSENT!,
database: process.env.DB_NAME_CONSENT!,
options : { encrypt:false, trustServerCertificate:true },

}

async function query<T>(text: string, params: Record<string, any>): Promise<T[]> {
  const pool = new sql.ConnectionPool(config)
  await pool.connect()
  try {
    const req = pool.request()
    for (const [k, v] of Object.entries(params)) req.input(k, v)
    const res = await req.query(text)
    return res.recordset as T[]
  } finally {
    await pool.close()
  }
}

export async function getPasswordConsent(email: string): Promise<string | null> {
  const rows = await query<{ RESERVASI_NO: string }>(
    `SELECT TOP 1 RESERVASI_NO
     FROM BAF_ORDER_DATA..consent_letter_h
     WHERE email = @email AND IS_ACTIVE = 1
     ORDER BY DTM_CRT DESC, CONSENT_LETTER_H_ID DESC`,
    { email })
  return rows.length ? String(rows[0].RESERVASI_NO) : null
}

