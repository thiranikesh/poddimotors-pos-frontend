import { z } from 'zod'
import { activeField, optionalText, requiredNumber, requiredText } from './common'

export const partSchema = z
  .object({
    partNo: requiredText(50, 'Enter the part number.'),
    barcode: optionalText(50),
    name: requiredText(150, 'Enter the part name.'),
    category: optionalText(50),
    brand: optionalText(50),
    unit: z.enum(['PIECE', 'SET', 'LITRE', 'METRE'], 'Choose a unit.'),
    sellingPrice: requiredNumber('Enter the selling price.'),
    lowStockLevel: requiredNumber('Enter the low-stock level.', { max: 99_999_999 }),
    location: optionalText(50),
    active: activeField,
  })
  .refine((part) => !['PIECE', 'SET'].includes(part.unit) || Number.isInteger(part.lowStockLevel), {
    path: ['lowStockLevel'],
    message: 'Pieces and sets must use whole numbers.',
  })
