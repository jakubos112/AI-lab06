type StyleItem = {
  id: string
  label: string
  href: string
}

const styles: StyleItem[] = [
  { id: 'style-1', label: 'Style 1', href: '/style-1.css' },
  { id: 'style-2', label: 'Style 2', href: '/style-2.css' }
]

const linkQuery = document.querySelector<HTMLLinkElement>('#theme-stylesheet')
const linksQuery = document.querySelector<HTMLElement>('#style-links')
const buttonQuery = document.querySelector<HTMLButtonElement>('#style-toggle')

if (!linkQuery) throw new Error('Missing <link id="theme-stylesheet">')
if (!linksQuery) throw new Error('Missing <nav id="style-links">')
if (!buttonQuery) throw new Error('Missing <button id="style-toggle">')

const link = linkQuery
const links = linksQuery
const button = buttonQuery

function findIndexById(id: string | null) {
  if (!id) return 0
  const index = styles.findIndex(s => s.id === id)
  return index >= 0 ? index : 0
}

function setActiveIndex(nextIndex: number) {
  if (nextIndex >= styles.length) nextIndex = 0
  const style = styles[nextIndex]
  link.href = style.href
  localStorage.setItem('activeStyle', style.id)
  generateLinks(style.id)
  button.textContent = 'Switch style'
}

function generateLinks(activeId: string) {
  const wrapper = document.createElement('div')
  wrapper.style.display = 'flex'
  wrapper.style.flexWrap = 'wrap'
  wrapper.style.gap = '12px'
  wrapper.style.marginBottom = '16px'

  for (const style of styles) {
    const a = document.createElement('a')
    a.href = '#'
    a.textContent = style.label

    if (style.id === activeId) {
      a.style.fontWeight = '700'
      a.style.textDecoration = 'underline'
    }

    a.addEventListener('click', (e) => {
      e.preventDefault()
      setActiveIndex(findIndexById(style.id))
    })

    wrapper.appendChild(a)
  }

  links.replaceChildren(wrapper)
}

const saved = localStorage.getItem('activeStyle')
setActiveIndex(findIndexById(saved))

button.addEventListener('click', () => {
  const current = localStorage.getItem('activeStyle')
  const currentIndex = findIndexById(current)
  setActiveIndex(currentIndex + 1)
})

button.style.position = 'fixed'
button.style.right = '16px'
button.style.bottom = '16px'
button.style.zIndex = '9999'
button.style.padding = '12px 16px'
button.style.border = '0'
button.style.borderRadius = '999px'
button.style.cursor = 'pointer'
button.style.fontWeight = '700'
