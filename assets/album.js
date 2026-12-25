// One dot per picture. The pictures can also be swiped, or moved with the arrow keys.
for (const album of document.querySelectorAll('.album')) {
  const track = album.querySelector('.track')
  const pictures = [...track.children]
  const calm = matchMedia('(prefers-reduced-motion: reduce)')
  const dots = pictures.map((picture, i) => {
    const dot = document.createElement('button')
    dot.type = 'button'
    dot.setAttribute('aria-label', `Picture ${i + 1} of ${pictures.length}: ${picture.querySelector('figcaption').textContent}`)
    dot.onclick = () => track.scrollTo({ left: i * track.clientWidth, behavior: calm.matches ? 'auto' : 'smooth' })
    return dot
  })
  album.querySelector('.dots').append(...dots)
  const mark = () => {
    const now = Math.round(track.scrollLeft / track.clientWidth)
    dots.forEach((dot, i) => (i === now ? dot.setAttribute('aria-current', 'true') : dot.removeAttribute('aria-current')))
  }
  track.addEventListener('scroll', mark, { passive: true })
  mark()
}
