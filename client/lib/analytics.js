const ENDPOINT = 'https://lens.hplush.dev/api/event'

function isLocal() {
  return (
    /^localhost$|^127(\.\d+){0,2}\.\d+$|^\[::1?]$/.test(location.hostname) ||
    location.protocol === 'file:'
  )
}

export function trackEvent(name, options = {}) {
  if (isLocal()) return
  fetch(ENDPOINT, {
    body: JSON.stringify({
      d: 'browsersl.ist',
      n: name,
      p: options.props,
      r: document.referrer || null,
      u: location.href
    }),
    headers: { 'Content-Type': 'text/plain' },
    keepalive: true,
    method: 'POST'
  }).catch(() => {})
}

trackEvent('pageview')
