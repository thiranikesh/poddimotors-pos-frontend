import { client, get } from './client'

export const getBackups = () => get('/backups')
/** A backup can take longer than other requests. */
export const runBackup = () => client.post('/backups', null, { timeout: 600_000 }).then((r) => r.data)
