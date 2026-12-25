const time = (value) => new Date(`${value.slice(0, 19).replace(' ', 'T')}Z`).getTime()

/** Both values are shop time without a zone. A backup runs every day, so 2 days means a problem. */
export const isBackupOld = (lastSuccessAt, currentTime) => time(currentTime) - time(lastSuccessAt) > 2 * 24 * 60 * 60 * 1000

export const fileSize = (bytes) => (bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`)
