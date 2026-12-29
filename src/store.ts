export interface Store {
  browser: string
  url: string
}

const CHROME: Store = {
  browser: 'Chrome',
  url: 'https://chromewebstore.google.com/detail/accesskeys/ojcoffhkbhoaiiadckmailcbdobembhh',
}
// TODO: replace these two store home pages with the listings once published
const EDGE: Store = {
  browser: 'Edge',
  url: 'https://microsoftedge.microsoft.com/addons/',
}
const FIREFOX: Store = {
  browser: 'Firefox',
  url: 'https://addons.mozilla.org/firefox/',
}

/** Other Chromium browsers (Brave, Opera, Vivaldi...) install from the Chrome Web Store. */
export function detectStore(userAgent: string): Store {
  if (/\bEdg(A|iOS)?\//.test(userAgent)) return EDGE
  if (/\b(Firefox|FxiOS)\//.test(userAgent)) return FIREFOX
  return CHROME
}
