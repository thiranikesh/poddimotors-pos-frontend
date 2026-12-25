import logo from '@/assets/logo.png'

/** The logo on black, beside the form. */
export function AuthFrame({ title, description, children }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1.1fr_1fr]">
      <div className="relative flex items-center justify-center overflow-hidden bg-ink p-8">
        <div className="stripes absolute -left-10 bottom-16 h-4 w-72 opacity-90" aria-hidden />
        <div className="stripes absolute top-16 -right-10 h-4 w-72 opacity-90" aria-hidden />
        <img src={logo} alt="Podii Motors, 3 wheel repair garage" className="w-40 max-w-full lg:w-[26rem]" />
      </div>
      <div className="flex items-center justify-center p-8">
        <div className="w-full max-w-sm">
          <h1 className="font-heading text-4xl font-bold italic">{title}</h1>
          <p className="mb-6 text-muted-foreground">{description}</p>
          {children}
        </div>
      </div>
    </div>
  )
}
