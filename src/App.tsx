import type React from 'react'
import { EpicStackLogo, logos } from './logos/logos'

function clsx(...classes: string[]) {
  return classes.filter(Boolean).join(' ')
}

const columnClasses: Record<(typeof logos)[number]['column'], string> = {
  1: 'xl:col-start-1',
  2: 'xl:col-start-2',
  3: 'xl:col-start-3',
  4: 'xl:col-start-4',
  5: 'xl:col-start-5',
}
const rowClasses: Record<(typeof logos)[number]['row'], string> = {
  1: 'xl:row-start-1',
  2: 'xl:row-start-2',
  3: 'xl:row-start-3',
  4: 'xl:row-start-4',
  5: 'xl:row-start-5',
  6: 'xl:row-start-6',
}

export default function App() {
  return (
    <div className="grid min-h-dvh place-items-center px-4 py-16">
      <div className="grid place-items-center gap-12 sm:gap-16 xl:max-w-7xl xl:grid-cols-[auto_1fr] xl:gap-x-24 xl:gap-y-4">
        <div className="flex max-w-md flex-col items-center text-center xl:col-start-2 xl:row-span-2 xl:row-start-3 xl:grid xl:max-w-none xl:grid-cols-[auto_1fr] xl:grid-rows-subgrid xl:gap-4 xl:text-left">
          <EpicStackLogo className="size-20 animate-slide-top xl:animate-slide-left xl:[animation-delay:0.5s]" />
          <h1 className="mt-6 animate-slide-top font-medium text-4xl [animation-delay:0.3s] sm:text-4.5xl md:mt-8 md:text-5xl lg:text-5.5xl xl:mt-0 xl:animate-slide-left xl:[animation-delay:0.8s]">
            The <span className="text-highlight">Epic</span> Stack
          </h1>
          <p className="mt-4 animate-slide-top text-slate-600 [animation-delay:0.8s] sm:text-lg md:mt-6 lg:text-xl xl:col-span-2 xl:mt-0 xl:animate-slide-left xl:[animation-delay:1.3s]">
            Check the{' '}
            <a
              href="#"
              className="text-black underline hover:no-underline focus:outline-none focus:ring-2 focus:ring-highlight"
            >
              Getting Started
            </a>{' '}
            guide file for how to get your project off the ground!
          </p>
        </div>
        <ul className="flex max-w-3xl flex-wrap justify-center gap-2 sm:gap-4 xl:row-span-6 xl:grid xl:grid-flow-col xl:grid-cols-5 xl:grid-rows-subgrid">
          {logos.map((logo, index) => (
            <li
              key={logo.href}
              style={{ '--loop-index': index } as React.CSSProperties}
              className={clsx(
                columnClasses[logo.column],
                rowClasses[logo.row],
                'motion-safe:animate-roll-reveal motion-reduce:animate-fade-in',
                'motion-safe:[animation-delay:calc(0.07s*var(--loop-index))]',
              )}
            >
              <a
                href={logo.href}
                className="grid size-20 place-items-center rounded-2xl bg-highlight/7 p-4 transition hover:-rotate-6 hover:bg-highlight/10 focus:outline-none focus:ring-2 focus:ring-highlight focus:ring-offset-2 sm:size-24"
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
