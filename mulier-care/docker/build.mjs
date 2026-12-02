import { readFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { parse } from 'dotenv'

// The file is mounted temporarily by BuildKit, outside the application tree.
const secrets = parse(readFileSync('/run/secrets/production_env'))
const required = [
  'APP_DB_PASSWORD',
  'PAYLOAD_SECRET',
  'PREVIEW_SECRET',
  'RESEND_API_KEY',
  'EMAIL_FROM_ADDRESS',
]
for (const name of required) {
  if (!secrets[name] || /^(REPLACE_|COPY_)/.test(secrets[name])) {
    throw new Error(`Set ${name} in the server's .env.production before building.`)
  }
}
// This also makes the password safe in Compose's database URL interpolation.
if (!/^[a-fA-F0-9]{64}$/.test(secrets.APP_DB_PASSWORD)) {
  throw new Error('APP_DB_PASSWORD must be a 64-character hexadecimal password.')
}
for (const name of ['NEXT_PUBLIC_SERVER_URL', 'NEXT_PUBLIC_TURNSTILE_SITE_KEY']) {
  if (!process.env[name] || /^(REPLACE_|COPY_)/.test(process.env[name])) {
    throw new Error(`Set the public build argument ${name}.`)
  }
}
if (!process.env.NEXT_PUBLIC_SERVER_URL.startsWith('https://')) {
  throw new Error('The VPS build requires an HTTPS NEXT_PUBLIC_SERVER_URL.')
}
if (/^[123]x0+/.test(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY)) {
  throw new Error('Use a real Turnstile site key for the production build.')
}

const env = {
  ...process.env,
  NODE_ENV: 'production',
  DATABASE_URL: `postgresql://mulier_care_app:${secrets.APP_DB_PASSWORD}@127.0.0.1:55432/mulier_care`,
}
// Do not pass the PostgreSQL administrator password to the application build.
for (const name of [
  'PAYLOAD_SECRET', 'PREVIEW_SECRET', 'RESEND_API_KEY',
  'EMAIL_FROM_ADDRESS', 'EMAIL_FROM_NAME', 'CRON_SECRET',
  'TURNSTILE_SECRET_KEY', 'TURNSTILE_ALLOWED_HOSTNAMES',
]) {
  if (secrets[name] !== undefined) env[name] = secrets[name]
}

// The workspace enables postbuild, which generates sitemap.xml and robots.txt.
const result = spawnSync('pnpm', ['run', 'build'], { env, stdio: 'inherit' })
if (result.error) throw result.error
process.exit(result.status ?? 1)
