import { Fragment } from 'react'

interface Shortcut {
  keys: string[]
  description: string
}

/** Default bindings, see src/content/keybindings.ts in the extension's repository */
const GROUPS: { title: string; shortcuts: Shortcut[] }[] = [
  {
    title: 'Opening links',
    shortcuts: [
      { keys: ['a-z', 'a-z'], description: 'Open the text link with these two letters underlined' },
      { keys: ['A-Z'], description: 'Open the text link with this capital letter underlined' },
      { keys: [';', 'a-z'], description: 'Open the icon or image with this hint' },
    ],
  },
  {
    title: 'Prefixes',
    shortcuts: [
      { keys: [','], description: 'Open the link in a new tab' },
      { keys: ['.'], description: 'Open the link in a new window' },
      { keys: ['\\'], description: 'Pass the next key to the website' },
    ],
  },
  {
    title: 'Miscellaneous',
    shortcuts: [
      { keys: ['Space'], description: 'Scroll down half a page' },
      { keys: ['Shift', 'Space'], description: 'Scroll up half a page' },
      { keys: ['Esc'], description: 'Exit text fields and reset the pending key' },
    ],
  },
]

function Shortcuts() {
  return GROUPS.map(({ title, shortcuts }) => (
    <Fragment key={title}>
      <h3>{title}</h3>
      <dl className="shortcuts">
        {shortcuts.map(({ keys, description }) => (
          <div key={description}>
            <dt>
              {keys.map((key, index) => (
                <Fragment key={index}>
                  {index > 0 && ' '}
                  <kbd>{key}</kbd>
                </Fragment>
              ))}
            </dt>
            <dd>{description}</dd>
          </div>
        ))}
      </dl>
    </Fragment>
  ))
}

export default Shortcuts
