import sql from 'mssql'
import dotenv from 'dotenv'
dotenv.config({ path: '.env.local' })

const config: sql.config = {
  server: process.env.DB_HOST_OTP!,
  port: Number(process.env.DB_PORT_OTP),
  user: process.env.DB_USER_OTP!,
  password: process.env.DB_PASSWORD_OTP!,
  database: process.env.DB_NAME_OTP!,
  options: { encrypt: false, trustServerCertificate: true },
}

async function query<T>(text: string, params: Record<string, any>): Promise<T[]> {
  const pool = await sql.connect(config)
  try {
    const req = pool.request()
    for (const [k, v] of Object.entries(params)) req.input(k, v)
    const res = await req.query(text)
    return res.recordset as T[]
  } finally {
    await pool.close()
  }
}

export async function getLatestOtp(msisdn: string): Promise<string | null> {
  const rows = await query<{ OTP: string }>(
    'SELECT TOP 1 OTP FROM BAFOTP.dbo.SMSOTP_LOG WHERE MSISDN = @msisdn ORDER BY ID DESC',
    { msisdn })
  return rows.length ? String(rows[0].OTP) : null
}