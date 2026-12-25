import { CircleCheck, DatabaseBackup, TriangleAlert } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { getBackups, runBackup } from '@/api/backupApi'
import { DataTable } from '@/components/common/DataTable'
import { ErrorState } from '@/components/common/ErrorState'
import { Panel } from '@/components/common/Panel'
import { Button } from '@/components/ui/button'
import { useLoad } from '@/hooks/useLoad'
import { fileSize } from '@/lib/backup'
import { dateTime } from '@/lib/format'

const COLUMNS = [
  { header: 'File', cell: (f) => <span className="font-medium">{f.name}</span> },
  { header: 'Created', cell: (f) => dateTime(f.createdAt) },
  { header: 'Size', align: 'right', cell: (f) => fileSize(f.sizeBytes) },
]

export function BackupSettings() {
  const source = useLoad('backups', getBackups)
  const [running, setRunning] = useState(false)
  const backups = source.data

  const start = async () => {
    setRunning(true)
    try {
      source.setData(await runBackup())
      toast.success('Backup finished.')
    } catch (error) {
      toast.error(error.message)
      source.reload()
    } finally {
      setRunning(false)
    }
  }

  return (
    <Panel
      title="Backup"
      actions={
        <Button onClick={start} disabled={running || !backups?.folder}>
          <DatabaseBackup /> {running ? 'Backing up…' : 'Back up now'}
        </Button>
      }
    >
      {source.error && !backups && <ErrorState error={source.error} onRetry={source.reload} />}
      {backups && (
        <>
          <div className="grid gap-2 border-b p-4 text-sm">
            {backups.lastError ? (
              <p className="flex items-center gap-2 text-destructive">
                <TriangleAlert className="size-4 shrink-0" aria-hidden /> The last backup failed: {backups.lastError}
              </p>
            ) : (
              backups.lastSuccessAt && (
                <p className="flex items-center gap-2 text-success">
                  <CircleCheck className="size-4 shrink-0" aria-hidden /> The last backup worked.
                </p>
              )
            )}
            <p>Last successful backup: {backups.lastSuccessAt ? dateTime(backups.lastSuccessAt) : 'none yet'}</p>
            <p>Folder: {backups.folder || 'not set. Add app.backup.folder to config/application.properties, then restart the system.'}</p>
            <p className="text-muted-foreground">A backup runs every day, and the newest 30 are kept. Use a folder on a USB or second drive, so the data is safe if this computer fails.</p>
          </div>
          {backups.files.length > 0 && (
            <div className="max-h-72 overflow-y-auto">
              <DataTable source={source} rows={backups.files} rowKey={(f) => f.name} columns={COLUMNS} />
            </div>
          )}
        </>
      )}
    </Panel>
  )
}
