import { post } from './client'

/** The backend saves one bill for each requestId, so sending the same sale again is safe. */
export const createSale = (sale) => post('/sales', sale)
