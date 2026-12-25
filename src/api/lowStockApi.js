import { get } from './client'

export const getLowStock = (query) => get('/low-stock', query)
export const getLowStockCount = () => get('/low-stock/count').then((result) => result.count)
