import { lazy, Suspense } from 'react'
import Layout from './layouts/Layout'
import Home from './pages/Home'

const Products = lazy(() => import('./pages/Products'))
const Gallery = lazy(() => import('./pages/Gallery'))
const CustomOrder = lazy(() => import('./pages/CustomOrder'))
const About = lazy(() => import('./pages/About'))
const FAQ = lazy(() => import('./pages/FAQ'))
const Contact = lazy(() => import('./pages/Contact'))

function App() {
  return (
    <Layout>
      <Home />
      <Suspense fallback={<div className="section-loading">Loading...</div>}>
        <Products />
        <Gallery />
        <CustomOrder />
        <About />
        <FAQ />
        <Contact />
      </Suspense>
    </Layout>
  )
}

export default App
