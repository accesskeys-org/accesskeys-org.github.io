function Features() {
  return (
    <div className="features">
      <article>
        <h3>Text links: type the underlined letters</h3>
        <p>Each link has two letters underlined, or one capital. Type them to open it.</p>
        <dl>
          <div>
            <dt className="link"><u>he</u>llo</dt>
            <dd><kbd>h</kbd> <kbd>e</kbd></dd>
          </div>
          <div>
            <dt className="link"><u>H</u>ello</dt>
            <dd><kbd>Shift</kbd> <kbd>h</kbd></dd>
          </div>
        </dl>
      </article>

      <article>
        <h3>Icons and images: press ; first</h3>
        <p>
          Pressing <kbd>;</kbd> shows a hint on each icon. Type its second character to click it.
        </p>
        <dl>
          <div>
            <dt className="icon">
              <svg viewBox="0 0 24 24" role="img" aria-label="Search icon">
                <circle cx="10.5" cy="10.5" r="6.5" />
                <path d="m15.5 15.5 5 5" />
              </svg>
              <span className="hint">;z</span>
            </dt>
            <dd><kbd>;</kbd> <kbd>z</kbd></dd>
          </div>
          <div>
            <dt className="icon">
              <svg viewBox="0 0 24 24" role="img" aria-label="Menu icon">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <span className="hint">;x</span>
            </dt>
            <dd><kbd>;</kbd> <kbd>x</kbd></dd>
          </div>
        </dl>
      </article>
    </div>
  )
}

export default Features
