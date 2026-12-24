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
  const [reset, home] = useState(0),
    [collapsed, collapse] = useState(innerWidth < 800)
  const input = useRef()
  useEffect(() => {
    const q = matchMedia('(max-width:799px)')
    const onChange = () => collapse(q.matches)
    q.addEventListener('change', onChange)
    return () => q.removeEventListener('change', onChange)
  }, [])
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
    if (innerWidth < 800) collapse(true)
  }
  function pick(items) {
    ping()
    if (items.length === 1) {
      const site = items[0]
      const path = '#/karhana/' + site.slug
      const popup =
        innerWidth >= 800 &&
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
    if (innerWidth < 800) collapse(true)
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
        search('')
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
    <main className={arriving ? 'arriving' : ''}>
      <Atlas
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
            search('')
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
            <button
              aria-label="Arassala"
              onClick={() => {
                search('')
                close()
              }}
            >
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
      {collapsed ? (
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
        <aside className="glass">
          <button className="panel-title" onClick={() => collapse(true)}>
            Pudaklar <ChevronLeft />
          </button>
          {sectors.map((label, i) => {
            const Icon = icons[i]
            return (
              <button
                key={i}
                className={sector === i ? 'active' : ''}
                onClick={() => {
                  filter(i)
                  group(null)
                  search('')
                  select(null)
                  home((n) => n + 1)
                  if (page !== 'list' || innerWidth < 800) close()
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
      <nav className="glass">
        <button
          className={page !== 'list' ? 'active' : ''}
          onClick={() => {
            search('')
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
      {page !== 'map' && (
        <section className="glass sheet" key={page}>
          <div className="sheet-top">
            <strong>
              {page === 'list'
                ? 'Kärhanalar (' + rows.length + ')'
                : 'Senagat hakynda'}
            </strong>
            <button
              aria-label="Ýap"
              onClick={() => {
                if (page === 'list') search('')
                close()
              }}
            >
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
                    <Icon />
                    <div>
                      {s.name}
                      <small>
                        {s.region} · {s.city}
                      </small>
                    </div>
                    <ChevronRight />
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
