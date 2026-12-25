import { useId, useRef, useState } from 'react'
import './DropRack.css'

const garments = [
  { id: 'midnight', name: 'Midnight Tee' },
  { id: 'glacier', name: 'Glacier Tee' },
  { id: 'ember', name: 'Ember Tee' },
  { id: 'forest', name: 'Forest Tee' },
  { id: 'dune', name: 'Dune Tee' },
  { id: 'violet', name: 'Violet Tee' },
]

function Garment({ product, back, onSideSettled }) {
  const [loaded, setLoaded] = useState({})
  return (
    <span className="sample-garment" aria-hidden="true">
      <span className="sample-hook" />
      <span className="sample-turn" data-back={back}>
        {['side', 'front', 'back'].map((view) => (
          <img
            key={view}
            className={`sample-face sample-face-${view}`}
            src={`/images/sample-rack/${product.id}-${view}.png`}
            fetchPriority={view === 'side' ? 'high' : 'low'}
            style={{ visibility: loaded[view] ? 'visible' : 'hidden' }}
            onLoad={() => {
              setLoaded(previous => ({ ...previous, [view]: true }))
              if (view === 'side') onSideSettled(product.id)
            }}
            onError={view === 'side' ? () => onSideSettled(product.id) : undefined}
            alt=""
            draggable="false"
          />
        ))}
      </span>
    </span>
  )
}

export default function DropRack({ hero = false }) {
  const headingId = useId()
  const [settledSides, setSettledSides] = useState(() => new Set())
  const ready = settledSides.size === garments.length

  function markSideSettled(id) {
    setSettledSides(previous => new Set(previous).add(id))
  }
  const [index, setIndex] = useState(0)
  const [rackActive, setRackActive] = useState(false)
  const [closeup, setCloseup] = useState(false)
  const [back, setBack] = useState(false)
  const start = useRef(null)
  const product = garments[index]
  const showDetails = rackActive || closeup

  function select(next) {
    setIndex((next + garments.length) % garments.length)
    setRackActive(true)
    setBack(false)
  }

  function closeInspect() {
    setCloseup(false)
    setRackActive(false)
    setBack(false)
  }

  function dismissOutside(event) {
    if (!closeup || event.target.closest('button')) return
    const garment = event.currentTarget.querySelector('.sample-item[aria-current] .sample-garment')
    const { left, right, top, bottom } = garment.getBoundingClientRect()
    const { clientX, clientY } = event
    if (clientX < left || clientX > right || clientY < top || clientY > bottom) closeInspect()
  }

  return (
    <section className={hero ? 'drop-rack drop-rack-hero' : 'drop-rack'} aria-labelledby={headingId} onClick={dismissOutside}>
      <header className="sample-header">
        {!hero && <p>ZUNO / CURRENT DROP</p>}
        <h1 id={headingId}>Wear your mindset.</h1>
        <p className="drop-rack-subtitle">Train in it. Live in it.</p>
      </header>
      <div
        className={`sample-stage ${closeup ? 'sample-closeup' : ''}`}
        onTouchStart={(event) => {
          const touch = event.touches[0]
          start.current = [touch.clientX, touch.clientY]
        }}
        onTouchCancel={() => { start.current = null }}
        onTouchEnd={(event) => {
          if (!start.current) return
          const [x, y] = start.current
          start.current = null
          const touch = event.changedTouches[0]
          const delta = touch.clientX - x
          if (Math.abs(delta) > 45 && Math.abs(delta) > Math.abs(touch.clientY - y)) {
            select(index + (delta < 0 ? 1 : -1))
          }
        }}
      >
        <div className="sample-rail" aria-hidden="true" />
        <div className="sample-supports" aria-hidden="true">
          <span />
          <span />
        </div>
        {closeup && <button type="button" className="sample-arrow sample-prev" aria-label="Previous garment" onClick={() => select(index - 1)}>←</button>}
        <div className="sample-clothes" style={{ '--garment-count': garments.length }} onPointerLeave={(event) => {
          if (event.pointerType === 'mouse') setRackActive(false)
        }}>
          {garments.map((item, position) => (
            <button
              key={item.id}
              type="button"
              className="sample-item"
              data-side={position < garments.length / 2 ? 'left' : 'right'}
              style={{ '--closeup-center': `${(garments.length / 2 - position) * 100}%` }}
              data-shift={rackActive && position !== index ? position < index ? 'left' : 'right' : undefined}
              aria-label={`Inspect ${item.name}`}
              aria-current={(rackActive || closeup) && position === index ? 'true' : undefined}
              disabled={closeup || !ready}
              aria-busy={!ready}
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse' && ready && !closeup) select(position)
              }}
              onFocus={(event) => {
                if (event.currentTarget.matches(':focus-visible')) select(position)
              }}
              onClick={() => { select(position); setCloseup(true) }}
            >
              <span className="sample-item-motion">
                <Garment product={item} back={position === index && back} onSideSettled={markSideSettled} />
              </span>
            </button>
          ))}
        </div>
        {closeup && <button type="button" className="sample-arrow sample-next" aria-label="Next garment" onClick={() => select(index + 1)}>→</button>}
      </div>
      <div className="sample-info">
        <div className="sample-item-label" aria-live="polite">
          {showDetails && <h2>{product.name}</h2>}
          {hero && !showDetails && (
            <a href="#shop" className="drop-rack-shop">
              Shop drop
              <span aria-hidden="true">↓</span>
            </a>
          )}
        </div>
        {closeup && (
          <>
            <div className="sample-toggle" role="group" aria-label="Garment view">
              <button type="button" aria-pressed={!back} onClick={() => setBack(false)}>Front</button>
              <button type="button" aria-pressed={back} onClick={() => setBack(true)}>Back</button>
            </div>
            <div className="sample-links">
              <button type="button" onClick={closeInspect}>Back to rack</button>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
