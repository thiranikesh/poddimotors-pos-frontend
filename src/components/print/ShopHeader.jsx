import logo from '@/assets/logo.png'

/** Top of every A4 document. */
export function ShopHeader({ settings, children }) {
  return (
    <header className="mb-5 flex items-start justify-between gap-6 border-b-2 border-black pb-4">
      <div className="flex items-center gap-4">
        <img src={settings.shopLogo || logo} alt="" className="size-20 object-contain" />
        <div>
          <p className="font-heading text-3xl leading-none font-bold">{settings.shopName}</p>
          <p className="mt-1 whitespace-pre-line">{settings.shopAddress}</p>
          <p>{settings.shopPhone}</p>
        </div>
      </div>
      <div className="text-right">{children}</div>
    </header>
  )
}
