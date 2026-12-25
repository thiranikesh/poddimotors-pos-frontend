import { useOutletContext } from 'react-router'

/** Returns a function that counts low-stock parts again for the menu, after stock changed. */
export const useStockChanged = () => useOutletContext().onStockChanged
