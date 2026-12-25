import { TriangleAlert } from 'lucide-react'
import { Link } from 'react-router'
import { getBackups } from '@/api/backupApi'
import { useLoad } from '@/hooks/useLoad'
import { now } from '@/lib/format'
import { isBackupOld } from '@/lib/backup'

/** Only an Admin sees this. It stays until a backup succeeds. */
export function BackupWarning() {
  const { data } = useLoad('backups', getBackups)
  if (!data) return null
  const problem = data.lastError
    ? 'The last backup failed.'
    : !data.lastSuccessAt
      ? 'There is no backup yet.'
      : isBackupOld(data.lastSuccessAt, now())
        ? 'The last backup is more than 2 days old.'
        : null
  if (!problem) return null
  return (
    <p role="alert" className="mb-5 flex flex-wrap items-center gap-2 rounded-lg bg-warning/12 px-4 py-3 text-warning">
      <TriangleAlert className="size-5 shrink-0" aria-hidden />
      <span className="font-medium">{problem}</span>
      <Link to="/settings" className="underline underline-offset-4">
        Open backup settings
      </Link>
    </p>
  )
}
