export const JOB_STATUS = {
  PENDING: 'Pending',
  IN_PROGRESS: 'In Progress',
  COMPLETED: 'Completed',
  DELIVERED: 'Delivered',
  CANCELLED: 'Cancelled',
}

export const ROLES = { ADMIN: 'Admin', CASHIER: 'Cashier' }

export const UNITS = { PIECE: 'Piece', SET: 'Set', LITRE: 'Litre', METRE: 'Metre' }

export const PRINT_FORMATS = { THERMAL_80MM: '80mm receipt', A4: 'A4 invoice' }

export const MOVEMENTS = {
  OPENING: 'Opening stock',
  PURCHASE: 'Purchase',
  SALE: 'Counter sale',
  JOB_ISSUE: 'Added to a job',
  JOB_RETURN: 'Returned from a job',
  VOID_RETURN: 'Returned by a voided bill',
  PURCHASE_VOID: 'Voided purchase',
  ADJUSTMENT: 'Adjustment',
}
