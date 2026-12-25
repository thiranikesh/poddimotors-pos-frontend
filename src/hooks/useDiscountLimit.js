import { useAuth } from './useAuth'
import { useSettings } from './useSettings'

/** The highest discount percentage this user can give, or null when there is no limit. */
export function useDiscountLimit() {
  const { isAdmin } = useAuth()
  const { settings } = useSettings()
  return isAdmin ? null : Number(settings.maxCashierDiscount)
}
