import Logo from './Logo.tsx'
import { detectStore } from './store.ts'
import './App.css'

const store = detectStore(navigator.userAgent)

function App() {
  return (
    <main>
      <Logo />
      <div>
        <h1>Access Keys</h1>
        <p>A flow state for navigating the web.</p>
      </div>
      <nav className="buttons" aria-label="Get Access Keys">
        <a className="btn primary" href={store.url}>
          Install for {store.browser}
        </a>
        <a className="btn" href="https://github.com/accesskeys-org/accesskeys">
          Source code
        </a>
      </nav>
    </main>
  )
}

export default App
