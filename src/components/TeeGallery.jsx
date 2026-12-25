import { useState } from 'react'
import { garments } from './garments'
import './TeeGallery.css'

const angles = ['front', 'side', 'back']

export default function TeeGallery() {
  const [view, setView] = useState('front')

  return (
    <section aria-labelledby="tee-gallery-title" className="mx-auto max-w-6xl px-4 py-10 sm:py-12">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2 id="tee-gallery-title" className="display text-4xl">
          The Tee <span className="text-brand">Edit</span>
        </h2>
        <div role="group" aria-label="View all tees from" className="tee-views flex rounded-full p-1">
          {angles.map(angle => (
            <button
              key={angle}
              type="button"
              aria-pressed={view === angle}
              onClick={() => setView(angle)}
              className="rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors hover:text-brand"
            >
              {angle}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-6">
        {garments.map(({ id, name }) => (
          <figure key={id} className="tee-card min-w-0">
            <div className="tee-card-images">
              {angles.map(angle => (
                <img
                  key={angle}
                  src={`/images/sample-rack/${id}-${angle}.png`}
                  alt={angle === view ? `${name}, ${angle} view` : ''}
                  width="400"
                  height="400"
                  data-angle={angle}
                  data-selected={angle === view}
                />
              ))}
            </div>
            <figcaption className="relative mx-auto grid w-fit max-w-full gap-1 rounded-xl bg-white px-4 py-2 text-center shadow-sm ring-1 ring-ink/5">
              <span className="text-xs leading-5 font-semibold sm:text-sm">{name}</span>
              <span className="text-sm leading-5 font-bold">₹749</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
