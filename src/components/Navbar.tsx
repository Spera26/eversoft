import { useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'

const menuItems = [
  { label: 'Home', to: '#home' },
  { label: 'Products', to: '#products' },
  { label: 'Gallery', to: '#gallery' },
  { label: 'Custom Order', to: '#custom-order' },
  { label: 'About', to: '#about' },
  { label: 'FAQ', to: '#faq' },
  { label: 'Contact', to: '#contact' },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="site-header">
      <nav className="nav-container" aria-label="Primary navigation">
        <a href="#home" className="brand">
          Eversoft
        </a>

        <button
          type="button"
          className="nav-toggle"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>

        <div
          className={isOpen ? 'nav-links open' : 'nav-links'}
          id="primary-navigation"
        >
          {menuItems.map((item) => (
            <a
              key={item.to}
              href={item.to}
              className="nav-link"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  )
}

export default Navbar
