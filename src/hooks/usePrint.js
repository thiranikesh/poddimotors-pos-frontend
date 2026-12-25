import { useContext } from 'react'
import { PrintContext } from '@/context/contexts'

/** Returns print(content, format). The format is THERMAL_80MM or A4. */
export const usePrint = () => useContext(PrintContext)
