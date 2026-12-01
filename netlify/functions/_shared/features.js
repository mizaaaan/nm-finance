import { isAdmin } from './auth.js'

// Site-owner switches, read from environment variables.

// "Reset all data" is destructive and irreversible, so it is OFF unless the
// site owner explicitly sets ENABLE_DATA_RESET=true.
export const resetEnabled = () => process.env.ENABLE_DATA_RESET === 'true'

// Only the accounts listed in RESET_EMAILS (comma-separated) may reset, and
// only while they are also admins. Other admins can still add / edit / delete
// but never wipe everything. An empty list means nobody can reset.
export const resetEmails = () =>
  String(process.env.RESET_EMAILS || '')
    .split(',')
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean)

// True only when the switch is on, the account is an admin, AND its email is
// in RESET_EMAILS. Fail-closed: any missing piece means no.
export function canReset(user) {
  if (!resetEnabled() || !user || !isAdmin(user)) return false
  const email = String(user.email || '').toLowerCase()
  return Boolean(email) && resetEmails().includes(email)
}
