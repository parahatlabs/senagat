import React, { useState, useRef, useEffect } from 'react'
import {
  ArrowUpRight,
  ArrowDown,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Expand,
  MapPin,
  X,
} from 'lucide-react'
import { icons, sectors } from './data'
import { ThemeButton } from './Theme'
import Diagram from './process/Diagram'
import photos from './photos.json'
import { technology, bookUrl } from './technology'

function Gallery({ images }) {
  const [index, set] = useState(0)
  const dialog = useRef(null)
  const start = useRef(null)
  const photo = images[index]
  const shift = (n) => set((i) => (i + images.length + n) % images.length)
  const controls = (
    <>
      <button
        className="prev"
        aria-label="Öňki surat"
        onClick={() => shift(-1)}
      >
        <ChevronLeft />
      </button>
      <button
        className="next"
        aria-label="Indiki surat"
        onClick={() => shift(1)}
      >
        <ChevronRight />
      </button>
      <span className="counter">
        {index + 1} / {images.length}
      </span>
    </>
  )
  return (
    <figure
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') shift(1)
        if (e.key === 'ArrowLeft') shift(-1)
      }}
      onTouchStart={(e) => {
        start.current = e.touches[0]
      }}
      onTouchEnd={(e) => {
        const a = start.current,
          b = e.changedTouches[0]
        if (
          a &&
          Math.abs(a.clientX - b.clientX) >
            Math.max(45, Math.abs(a.clientY - b.clientY))
        )
          shift(b.clientX < a.clientX ? 1 : -1)
      }}
    >
      <div className="gallery">
        <button
          className="cover"
          aria-label="Suraty ulalt"
          onClick={() => dialog.current.showModal()}
        >
          <img src={photo.src} alt={photo.caption} />
          <Expand />
        </button>
        {controls}
      </div>
      <figcaption aria-live="polite">
        {photo.caption}
        <a
          href={photo.source}
          target="_blank"
          rel="noreferrer"
          aria-label="Suratyň çeşmesi"
        >
          <ArrowUpRight />
        </a>
      </figcaption>
      <div className="thumbs">
        {images.map((image, i) => (
          <button
            key={image.src}
            aria-pressed={i === index}
            aria-label={'Surat ' + (i + 1)}
            onClick={() => set(i)}
          >
            <img alt="" src={image.src} />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label="Suratlar"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close()
        }}
      >
        <img src={photo.src} alt={photo.caption} />
        {controls}
        <button
          aria-label="Suraty ýap"
          className="exit"
          onClick={() => dialog.current.close()}
        >
          <X />
        </button>
        <a href={photo.source} target="_blank" rel="noreferrer">
          {photo.caption} · {new URL(photo.source).hostname}
          <ArrowUpRight />
        </a>
      </dialog>
    </figure>
  )
}

export default function Factory({ site, back, theme }) {
  const { feed, steps, note, books, link } = technology[site.slug]
  const images = photos[site.slug]
  const sources = [
    ...new Set(
      [site.source, link, ...images.map((p) => p.source)].filter(Boolean),
    ),
  ]
  const Icon = icons[site.sector]
  useEffect(() => {
    const title = document.title
    document.title = site.name + ' · SENAGAT'
    return () => {
      document.title = title
    }
  }, [site])
  return (
    <article className="factory">
      <div className="factory-bar">
        <div>
          <img src="./mark.svg" alt="" /> SENAGAT
        </div>
        <ThemeButton theme={theme} />
        <button onClick={back}>
          <ChevronLeft />
          Yza dolan
        </button>
      </div>
      <div className="factory-body">
        <div className="overview">
          <Gallery images={images} />
          <div className="description">
            <div className="sector">
              <Icon />
              {sectors[site.sector]}
            </div>
            <h1>{site.name}</h1>
            <small>
              <MapPin />
              {site.region} · {site.city}
            </small>
            <p>{site.description}</p>
            <dl className="facts">
              {site.year && (
                <div>
                  <dt>Açylan ýyly</dt>
                  <dd>{site.year}</dd>
                </div>
              )}
              {site.capacity && (
                <div>
                  <dt>Taslama kuwwaty</dt>
                  <dd>{site.capacity}</dd>
                </div>
              )}
            </dl>
            <button
              className="show-process"
              onClick={() =>
                document.getElementById('process').scrollIntoView({
                  behavior: matchMedia('(prefers-reduced-motion: reduce)')
                    .matches
                    ? 'instant'
                    : 'smooth',
                })
              }
            >
              Tehnologik shema <ArrowDown />
            </button>
          </div>
        </div>
        <Diagram slug={site.slug} steps={steps} />
        <div className="production">
          <div>
            <h2>Önümçiligiň tapgyrlary</h2>
            <dl className="materials">
              <div>
                <dt>Çig mal</dt>
                <dd>{feed}</dd>
              </div>
              <div>
                <dt>Önüm</dt>
                <dd>{site.product}</dd>
              </div>
            </dl>
            <ol>
              {steps.map(([title, text, formula]) => (
                <li key={title}>
                  <strong>{title}</strong>
                  <p>{text}</p>
                  {formula && <div className="reaction">{formula}</div>}
                </li>
              ))}
            </ol>
            <p className="note">{note}</p>
          </div>
          <div className="literature">
            {books && (
              <>
                <h2>
                  <BookOpen />
                  Okuw edebiýatlary
                </h2>
                {books.map(([book, pages, subject]) => (
                  <a
                    key={pages}
                    className="book"
                    href={bookUrl(book, pages)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>
                      {subject}
                      <small>
                        {book} · sah. {pages}
                      </small>
                    </span>
                    <b>
                      PDF <ArrowUpRight />
                    </b>
                  </a>
                ))}
              </>
            )}
            <details open={!books}>
              <summary>Maglumat we surat çeşmeleri</summary>
              {['tejen', 'garabogaz', 'maryurea'].includes(site.slug) && (
                <>
                  <a
                    href="https://www.epa.gov/sites/default/files/2020-09/documents/8.1_synthetic_ammonia.pdf"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Ammiak · EPA AP-42, 8.1 <ArrowUpRight />
                  </a>
                  <a
                    href="https://www.epa.gov/system/files/documents/2024-04/ap42_4thed_orig.pdf#page=501"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Karbamid · EPA AP-42, 6.14 <ArrowUpRight />
                  </a>
                </>
              )}
              {sources.map((url, i) => (
                <a href={url} key={url} target="_blank" rel="noreferrer">
                  {i === 0 ? 'Kärhana' : url === link ? 'Tehnologiýa' : 'Surat'}{' '}
                  · {new URL(url).hostname}
                  <ArrowUpRight />
                </a>
              ))}
            </details>
            <p className="notice">Kartadaky ýerleşýän ýeri takmynydyr.</p>
          </div>
        </div>
      </div>
    </article>
  )
}
