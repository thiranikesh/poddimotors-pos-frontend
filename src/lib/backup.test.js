import { expect, it } from 'vitest'
import { fileSize, isBackupOld } from './backup'

it('finds an old backup', () => {
  expect(isBackupOld('2026-12-24T09:00:00.123', '2026-12-26 08:59:59')).toBe(false)
  expect(isBackupOld('2026-12-24T09:00:00', '2026-12-26 09:00:01')).toBe(true)
})

it('shows file sizes', () => {
  expect(fileSize(200)).toBe('1 KB')
  expect(fileSize(1.5 * 1024 * 1024)).toBe('1.5 MB')
})
