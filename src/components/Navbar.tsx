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
  return (
    <header className="site-header">
      <nav className="nav-container" aria-label="Primary navigation">
        <a href="#home" className="brand">
          Eversoft
        </a>

        <div className="nav-links">
          {menuItems.map((item) => (
            <a key={item.to} href={item.to} className="nav-link">
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  )
}

export default Navbar
