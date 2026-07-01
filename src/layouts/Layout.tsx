import type { ReactNode } from 'react'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'

type LayoutProps = {
  children: ReactNode
}

function Layout({ children }: LayoutProps) {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#home">
        Skip to main content
      </a>
      <Navbar />
      <main className="main-content" id="main-content">
        {children}
      </main>
      <Footer />
    </div>
  )
}

export default Layout
