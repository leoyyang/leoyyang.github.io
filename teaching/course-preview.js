(() => {
  const frame = document.querySelector('#teaching .course-constellation')
  const link = document.querySelector('#teaching .course-map-link')
  if (!frame || !link) return
  const sync = () => frame.contentWindow.postMessage({
    type: 'homepage-theme', dark: document.body.classList.contains('dark')
  }, location.origin)
  frame.addEventListener('load', sync)
  new MutationObserver(sync).observe(document.body, {attributes: true, attributeFilter: ['class']})
  window.addEventListener('message', event => {
    if (event.origin !== location.origin || event.source !== frame.contentWindow) return
    if (event.data?.type !== 'module' || !Number.isInteger(event.data.index) || event.data.index < 1 || event.data.index > 11) return
    link.hash = (document.documentElement.lang.startsWith('zh') ? 'zh-' : '') + 'm' + event.data.index
  })
})()
