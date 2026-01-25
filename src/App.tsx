import { EpicStackLogo, logos } from './logos/logos'

export default function App() {
  return (
    <div className="grid min-h-dvh place-items-center px-4 py-16">
      <div className="grid place-items-center gap-12 sm:gap-16">
        <div className="flex max-w-md flex-col items-center text-center">
          <EpicStackLogo className="size-20" />
          <h1 className="mt-6 font-medium text-4xl sm:text-4.5xl md:mt-8 md:text-5xl lg:text-5.5xl">
            The <span className="text-highlight">Epic</span> Stack
          </h1>
          <p className="mt-4 text-slate-600 sm:text-lg md:mt-6 lg:text-xl">
            Check the{' '}
            <a href="#" className="text-black underline">
              Getting Started
            </a>{' '}
            guide file for how to get your project off the ground!
          </p>
        </div>
        <ul className="flex max-w-3xl flex-wrap justify-center gap-2">
          {logos.map((logo) => (
            <li key={logo.href}>
              <a
                href={logo.href}
                className="grid size-20 place-items-center rounded-2xl bg-highlight/7 p-4 sm:size-24"
              >
                <img className="w-16" src={logo.src} alt={logo.alt} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
