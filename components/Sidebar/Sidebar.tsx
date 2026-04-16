'use client'

import Link from 'next/link'

export const Sidebar = () => {
  return (
    <aside className="sidebar">
        <h2 className='logo'> Survival</h2>
      <nav>
        <Link href="/">🏠 Home</Link>
        <Link href="/about">👤 About</Link>
      </nav>
    </aside>
  )
}
