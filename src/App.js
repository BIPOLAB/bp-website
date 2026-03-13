import React from 'react'

const h = React.createElement

function NavCol({ title, items = [], icon = null, alignRight = false }) {
  return h(
    'div',
    { className: (alignRight ? 'text-right ' : '') + 'space-y-2' },
    h('div', { className: 'text-neutral-300/90 text-xl leading-none whitespace-pre-line' }, title),
    icon,
    items.length
      ? h('ul', { className: 'space-y-1 text-sm text-neutral-400/90' },
          ...items.map((t, i) => h('li', { key: i }, t)))
      : null
  )
}

function Header() {
  return h(
    'header',
    { className: 'bg-black text-neutral-100' },
    h(
      'div',
      { className: 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-10' },
      h(
        'div',
        { className: 'grid grid-cols-2 sm:grid-cols-6 gap-6 items-start' },
        h(NavCol, { title: 'teenage\nengineering', items: ['2025 august'] }),
        h(NavCol, { title: 'products', items: ['audio & synthesizers', 'wireless speakers', 'designs'] }),
        h(NavCol, { title: 'store', items: ['visit store', 'checkout'], icon: h('div', { className: 'h-10 w-10 border border-neutral-700/70 rounded-sm' }) }),
        h(NavCol, { title: 'now', items: ['newsletter', 'instagram', 'blog'], icon: h('div', { className: 'h-10 w-10 border border-neutral-700/70' }) }),
        h(NavCol, { title: 'support', items: ['guides', 'downloads', 'support portal'], icon: h('div', { className: 'h-10 w-10 rounded-full border border-neutral-700/70' }) }),
        h('div', { className: 'hidden sm:block text-right' },
          h('div', { className: 'text-[64px] leading-none font-light text-neutral-300/50 select-none' }, '’25'),
          h('div', { className: 'text-xs text-neutral-500/70' }, '— THE FLIPPED OUT YEAR')
        )
      ),
      h('h1', { className: 'mt-10 text-center text-3xl sm:text-5xl font-light tracking-wide text-neutral-100' }, 'field system™ black')
    )
  )
}

function HeroImage() {
  return h(
    'section',
    { className: 'bg-black' },
    h(
      'div',
      { className: 'mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-16' },
      h(
        'div',
        {
          className: 'relative mx-auto aspect-[16/7] w-full overflow-hidden rounded-md bg-neutral-900 bg-center bg-cover',
          style: { backgroundImage: 'url("/hero.png")' }   // ← pon tu imagen en public/hero.jpg
        },
        h('div', {
          className:
            'pointer-events-none absolute inset-0 ' +
            'bg-[radial-gradient(120%_80%_at_50%_50%,rgba(0,0,0,0)_35%,rgba(0,0,0,0.85))]'
        })
      )
    )
  )
}

function Footer() {
  return h(
    'footer',
    { className: 'bg-black text-neutral-500 text-xs' },
    h(
      'div',
      { className: 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 flex items-center justify-between' },
      h('span', null, '© ' + new Date().getFullYear() + ' bipolab — all rights reserved.'),
      h('span', null, 'made with ♥')
    )
  )
}

export default function App() {
  return h(React.Fragment, null, h(Header), h(HeroImage), h(Footer))
}
