import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Search,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Info,
  Map,
  List,
  ChevronRight,
  ChevronLeft,
  SlidersHorizontal,
  X,
  ExternalLink,
  Play,
} from 'lucide-react'
import '@fontsource-variable/manrope'
import './style.css'
import './mobile.css'
import photos from './photos.json'
import { sites, sectors, icons } from './data'
import Atlas from './Atlas'
import Factory from './Factory'
import { ThemeButton, useTheme } from './Theme'
import { globe } from './scene'

function Intro({ end }) {
  const ref = useRef()
  useEffect(() => {
    const cleanup = globe(ref.current)
    const timer = setTimeout(end, cleanup ? 2300 : 0)
    return () => {
      clearTimeout(timer)
      cleanup?.()
    }
  }, [])
  return (
    <div className="intro">
      <canvas ref={ref} />
      <button onClick={end}>
        Geçir <ChevronRight />
      </button>
    </div>
  )
}

let audio
function sound() {
  if (!audio) {
    audio = new AudioContext()
    for (const f of [110, 164.81, 220.3, 277.18, 329.63]) {
      const osc = audio.createOscillator(),
        gain = audio.createGain()
      osc.frequency.value = f
      gain.gain.value = 0.018
      osc.connect(gain).connect(audio.destination)
      const mod = audio.createOscillator(),
        depth = audio.createGain()
      mod.frequency.value = 0.04 + Math.random() * 0.09
      depth.gain.value = 0.014
      mod.connect(depth).connect(gain.gain)
      mod.start()
      osc.start()
    }
  }
}
function ping() {
  if (audio?.state !== 'running') return
  const osc = audio.createOscillator(),
    gain = audio.createGain()
  osc.frequency.value = 660
  gain.gain.value = 0.06
  gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.25)
  osc.connect(gain).connect(audio.destination)
  osc.start()
  osc.stop(audio.currentTime + 0.26)
}
const normalize = (s) =>
  s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('ı', 'i')
function routedSite() {
  return sites.find((site) => location.hash === '#/karhana/' + site.slug)
}

function leaveFactory() {
  if (window.opener && !window.opener.closed) {
    window.close()
    return
  }
  if (history.state?.fromAtlas) history.back()
  else location.replace(location.pathname + location.search)
}

const compactScreen = matchMedia(
  '(max-width: 799px), (max-height: 500px) and (max-width: 1000px)',
)

function SitePreview({ site }) {
  return (
    <>
      <img
        loading="lazy"
        decoding="async"
        src={photos[site.slug][0].src}
        alt=""
      />
      <div>
        <strong>{site.name}</strong>
        <small>
          {site.city} · {sectors[site.sector]}
        </small>
      </div>
      <ChevronRight />
    </>
  )
}

function App() {
  const theme = useTheme()
  const [detail, setDetail] = useState(routedSite)
  const [arriving, transition] = useState(false)
  useEffect(() => {
    let timer
    function route() {
      clearTimeout(timer)
      const site = routedSite()
      if (!site) {
        transition(false)
        select(null)
        setDetail(null)
        return
      }
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setDetail(site)
        return
      }
      select(site)
      transition(true)
      timer = setTimeout(() => {
        transition(false)
        setDetail(site)
      }, 640)
    }
    window.addEventListener('hashchange', route)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('hashchange', route)
    }
  }, [])

  const [intro, setIntro] = useState(
    () =>
      !detail &&
      !sessionStorage.seen &&
      !matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [music, setMusic] = useState(false),
    [full, setFull] = useState(false)
  const [sector, filter] = useState(0),
    [query, search] = useState('')
  const [page, show] = useState('map'),
    [focus, select] = useState(null),
    [cluster, group] = useState(null)
  const [reset, home] = useState(0)
  const [mobile, setMobile] = useState(compactScreen.matches)
  const [collapsed, collapse] = useState(false)
  const mapView = useRef(null)
  const filters = useRef(null)
  const strip = useRef(null)
  const sheet = useRef(null)
  const scroll = useRef({})
  const input = useRef()
  useEffect(() => {
    const onChange = () => setMobile(compactScreen.matches)
    compactScreen.addEventListener('change', onChange)
    return () => compactScreen.removeEventListener('change', onChange)
  }, [])
  useEffect(() => {
    if (detail || !mobile) return
    const viewport = window.visualViewport
    const resize = () => {
      const inset = viewport
        ? innerHeight - viewport.height - viewport.offsetTop
        : 0
      document.documentElement.style.setProperty(
        '--keyboard',
        Math.max(0, inset) + 'px',
      )
    }
    resize()
    viewport?.addEventListener('resize', resize)
    viewport?.addEventListener('scroll', resize)
    return () => {
      viewport?.removeEventListener('resize', resize)
      viewport?.removeEventListener('scroll', resize)
      document.documentElement.style.removeProperty('--keyboard')
    }
  }, [mobile, detail])
  useEffect(() => {
    if (detail) return
    if (mobile)
      filters.current
        ?.querySelector('.active')
        ?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
    if (strip.current) strip.current.scrollLeft = scroll.current.strip || 0
    if (sheet.current) sheet.current.scrollTop = scroll.current.sheet || 0
    scroll.current = {}
  }, [detail, sector, query, page, cluster, mobile])
  const visible = sites.filter(
    (s) =>
      (!sector || s.sector === sector) &&
      normalize(
        [s.name, s.city, s.region, s.product, sectors[s.sector]].join(' '),
      ).includes(normalize(query.trim())),
  )
  const rows = cluster || visible
  function close() {
    select(null)
    group(null)
    show('map')
    search('')
  }
  function pick(items) {
    ping()
    if (items.length === 1) {
      const site = items[0]
      const path = '#/karhana/' + site.slug
      const popup =
        !mobile &&
        !document.fullscreenElement &&
        window.open(
          path,
          '_blank',
          'popup=yes,width=1240,height=860,resizable=yes,scrollbars=yes',
        )
      if (popup) {
        if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
          select(site)
          window.setTimeout(() => select(null), 1100)
        }
        return
      }
      scroll.current = {
        sheet: sheet.current?.scrollTop,
        strip: strip.current?.scrollLeft,
      }
      input.current?.blur()
      location.hash = path
      history.replaceState({ fromAtlas: true }, '', location.href)
    } else {
      select(null)
      group(items)
      show('list')
    }
  }
  function list() {
    select(null)
    group(null)
    show('list')
  }
  useEffect(() => {
    const sync = () => setFull(!!document.fullscreenElement)
    const key = (e) => {
      if (document.querySelector('dialog[open]')) return
      if (routedSite()) {
        if (e.key === 'Escape') leaveFactory()
        return
      }
      if (e.key === 'Escape') {
        close()
        setIntro(false)
        input.current.blur()
      }
      if (e.key === '/' && document.activeElement !== input.current) {
        e.preventDefault()
        input.current.focus()
      }
    }
    document.addEventListener('keydown', key)
    document.addEventListener('fullscreenchange', sync)
    return () => {
      document.removeEventListener('keydown', key)
      document.removeEventListener('fullscreenchange', sync)
    }
  }, [])
  if (detail)
    return (
      <Factory
        theme={theme}
        key={detail.slug}
        site={detail}
        back={leaveFactory}
      />
    )
  return (
    <main
      className={[mobile ? 'mobile' : '', arriving ? 'arriving' : ''].join(' ')}
      data-page={page}
      data-search={page === 'list' && query ? true : undefined}
    >
      <Atlas
        mapView={mapView}
        mobile={mobile}
        day={theme.day}
        sites={visible}
        focus={focus}
        reset={reset}
        onPick={pick}
        open={() => {
          select(null)
          show('info')
        }}
      />
      <header>
        <button
          className="brand"
          onClick={() => {
            home((n) => n + 1)
            filter(0)
            close()
          }}
        >
          <img src="./mark.svg" />
          <div>
            SENAGAT<small>Türkmenistanyň senagat kartasy</small>
          </div>
        </button>
        <div className="search glass">
          <Search />
          <input
            ref={input}
            autoComplete="off"
            enterKeyHint="search"
            spellCheck={false}
            placeholder="Kärhana gözle..."
            aria-label="Kärhana gözle"
            value={query}
            onFocus={list}
            onChange={(e) => {
              search(e.target.value)
              list()
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && visible.length) {
                pick([visible[0]])
                input.current.blur()
              }
            }}
          />
          {query ? (
            <button aria-label="Arassala" onClick={close}>
              <X />
            </button>
          ) : (
            <kbd>/</kbd>
          )}
        </div>
        <div className="tools">
          <ThemeButton theme={theme} />
          <button
            className="glass"
            aria-label="Saz"
            aria-pressed={music}
            onClick={async () => {
              sound()
              if (music) await audio.suspend()
              else await audio.resume()
              setMusic(!music)
            }}
          >
            {music ? <Volume2 /> : <VolumeX />}
          </button>
          {document.fullscreenEnabled && (
            <button
              className="glass fullscreen"
              aria-label="Doly ekran"
              onClick={() =>
                full
                  ? document.exitFullscreen()
                  : document.documentElement.requestFullscreen()
              }
            >
              {full ? <Minimize /> : <Maximize />}
            </button>
          )}
          <button
            className="glass"
            aria-label="Maglumat"
            onClick={() => {
              select(null)
              show('info')
            }}
          >
            <Info />
          </button>
        </div>
      </header>
      {!mobile && collapsed ? (
        <button
          className="glass expand"
          onClick={() => {
            close()
            collapse(false)
          }}
        >
          <SlidersHorizontal />
          {sectors[sector]}
        </button>
      ) : (
        <aside ref={filters} className="glass" aria-label="Pudaklar">
          <button className="panel-title" onClick={() => collapse(true)}>
            Pudaklar <ChevronLeft />
          </button>
          {sectors.map((label, i) => {
            const Icon = icons[i]
            return (
              <button
                key={i}
                aria-pressed={sector === i}
                className={sector === i ? 'active' : ''}
                onClick={() => {
                  filter(i)
                  group(null)
                  search('')
                  select(null)
                  home((n) => n + 1)
                  if (page !== 'list') close()
                  ping()
                }}
              >
                <Icon />
                {label}
                <span>{sites.filter((s) => !i || s.sector === i).length}</span>
              </button>
            )
          })}
        </aside>
      )}
      {mobile ? (
        page === 'map' && (
          <section className="explore">
            <button className="open-list" onClick={list}>
              <strong>
                Kärhanalar <span>{visible.length}</span>
              </strong>
              <span>
                <List />
                Sanaw
              </span>
            </button>
            <div ref={strip} className="preview-strip">
              {visible.map((site) => (
                <button key={site.id} onClick={() => pick([site])}>
                  <SitePreview site={site} />
                </button>
              ))}
            </div>
          </section>
        )
      ) : (
        <nav className="glass">
          <button
            className={page !== 'list' ? 'active' : ''}
            onClick={() => {
              close()
              home((n) => n + 1)
            }}
          >
            <Map />
            Karta
          </button>
          <button className={page === 'list' ? 'active' : ''} onClick={list}>
            <List />
            Sanaw
          </button>
        </nav>
      )}
      {page !== 'map' && (
        <section
          ref={sheet}
          className={
            'glass sheet' + (cluster && page === 'list' ? ' cluster' : '')
          }
          key={page}
        >
          <div className="sheet-top">
            <strong>
              {page === 'list'
                ? 'Kärhanalar (' + rows.length + ')'
                : 'Senagat hakynda'}
            </strong>
            <button aria-label="Ýap" onClick={close}>
              <X />
            </button>
          </div>
          {page === 'list' ? (
            <div className="rows">
              {!rows.length && <p>Kärhana tapylmady.</p>}
              {rows.map((s) => {
                const Icon = icons[s.sector]
                return (
                  <button key={s.id} onClick={() => pick([s])}>
                    {mobile ? (
                      <SitePreview site={s} />
                    ) : (
                      <>
                        <Icon />
                        <div>
                          {s.name}
                          <small>
                            {s.region} · {s.city}
                          </small>
                        </div>
                        <ChevronRight />
                      </>
                    )}
                  </button>
                )
              })}
            </div>
          ) : (
            <article>
              <h1>Türkmenistanyň senagat kartasy</h1>
              <p>
                Bu interaktiw kartada {sectors.length - 1} pudak boýunça{' '}
                {sites.length} kärhana görkezilýär. Sanaw entek doly däl.
                Ýerleşýän ýerler şäher ýa-da etrap derejesinde takmynan
                görkezildi.
              </p>
              <p>
                Kärhana barada maglumat almak üçin onuň şekiline basyň. San
                birnäçe kärhananyň bir ýerde toparlanandygyny aňladýar.
              </p>
              <button
                className="back"
                onClick={() => {
                  close()
                  home((n) => n + 1)
                  setIntro(true)
                }}
              >
                <Play />
                Giriş sahnasyny görkez
              </button>
              <p>
                Ilkinji ýüklenişden soň karta internetsiz işleýär. Daşarky
                çeşmeleri açmak üçin internet gerek.
              </p>
              {[
                [
                  'NASA Blue Marble · GIBS',
                  'https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-topography/',
                ],
                ['Natural Earth · 1:10m', 'https://www.naturalearthdata.com/'],
                [
                  'AWS Terrain Tiles · Mapzen',
                  'https://registry.opendata.aws/terrain-tiles/',
                ],
              ].map(([n, url]) => (
                <a target="_blank" rel="noreferrer" key={url} href={url}>
                  {n}
                  <ExternalLink />
                </a>
              ))}
            </article>
          )}
        </section>
      )}
      {intro && (
        <Intro
          end={() => {
            setIntro(false)
            sessionStorage.seen = '1'
          }}
        />
      )}
    </main>
  )
}
createRoot(document.getElementById('root')).render(<App />)
if (import.meta.env.PROD && 'serviceWorker' in navigator)
  navigator.serviceWorker.register('./sw.js')
