import { EpicStackLogo, logos } from './logos/logos'

export default function App() {
  return (
    <div className="grid min-h-dvh place-items-center px-4 py-16">
      {/* Layout container */}
      <div className="grid place-items-center gap-12">
        <div>
          <EpicStackLogo className="size-20" />
          <h1>
            The <span className="text-highlight">Epic</span> Stack
          </h1>
          <p>
            Check the <a href="#">Getting Started</a> guide file for how to get
            your project off the ground!
          </p>
        </div>
        <ul>
          {logos.map((logo) => (
            <li key={logo.href}>
              <a href={logo.href}>
                <img className="w-16" src={logo.src} alt={logo.alt} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
