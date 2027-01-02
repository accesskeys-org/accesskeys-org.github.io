import Features from './Features.tsx'
import Logo from './Logo.tsx'
import Shortcuts from './Shortcuts.tsx'
import { detectStore } from './store.ts'
import demo from './assets/demo.gif'
import './App.css'

const REPOSITORY = 'https://github.com/accesskeys-org/accesskeys'

const store = detectStore(navigator.userAgent)

function App() {
  return (
    <main>
      <header className="hero">
        <Logo />
        <div>
          <h1>Access Keys</h1>
          <p>A flow state for navigating the web.</p>
        </div>
        <nav className="buttons" aria-label="Get Access Keys">
          <a className="btn primary" href={store.url}>
            Install for {store.browser}
          </a>
          <a className="btn" href={REPOSITORY}>
            <svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor" aria-hidden="true">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
            </svg>
            Source code
          </a>
        </nav>
        <a className="more" href="#about">
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            <path d="m3 6 5 5 5-5" />
          </svg>
        </a>
      </header>

      <section id="about">
        <h2>About</h2>
        <p>
        Access Keys is a browser extension that allows a better keyboard centric navigation of webpages. Its primary function is to map two-key shortcuts to clickable links, providing a keyboard-based workflow that is both robust and elegant. Access Keys draws inspiration from <a href="https://vimium.github.io/">Vimium</a> as well as a little-known HTML feature: the "<a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/accesskey">accesskey</a>" attribute.

        </p>
      </section>

      <section>
        <h2>Demo</h2>
        <img
          className="demo"
          src={demo}
          width="1600"
          height="1000"
          alt="Demo: typing the underlined letters of a link opens it, and pressing ; reveals the shortcuts of icons"
        />
      </section>

      <section>
        <h2>Main Features</h2>
        <Features />
      </section>

      <section>
        <h2>Keyboard shortcuts</h2>
        <Shortcuts />
        <p>
          Tip: <kbd>Esc</kbd> comes up a lot, so consider remapping <kbd>Caps Lock</kbd> to it.
        </p>
      </section>

      <footer>
        <p>
          Learn more or contribute on <a href={REPOSITORY}>GitHub</a>.
        </p>
        <p>
          <a href="/privacy.html">Privacy policy</a>
        </p>
        <p className="copyright">© 2026 Roméo Maignal, Access Keys contributors</p>
      </footer>
    </main>
  )
}

export default App
