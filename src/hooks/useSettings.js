import { useContext } from 'react'
import { SettingsContext } from '@/context/contexts'

export const useSettings = () => useContext(SettingsContext)
