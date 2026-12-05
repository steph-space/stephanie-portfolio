import { useEffect } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import CaseStudy from './pages/CaseStudy'
import { profile } from './data/site'
import { useRoute } from './lib/router'
import './styles/app.css'

export default function App() {
  const route = useRoute()

  useEffect(() => {
    if (route.name === 'home') {
      document.title = `${profile.fullName} — ${profile.role}`
    }
  }, [route.name])

  return (
    <div className={`site${route.name === 'work' ? ' site--subpage' : ''}`}>
      <Header />
      {route.name === 'work' ? <CaseStudy slug={route.slug} /> : <Home />}
      <Footer />
    </div>
  )
}
