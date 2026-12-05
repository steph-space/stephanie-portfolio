import Hero from '../components/Hero'
import SelectedWork from '../components/SelectedWork'
import About from '../components/About'
import Services from '../components/Services'
import Experience from '../components/Experience'
import Contact from '../components/Contact'

const tickerItems = [
  'Product design',
  'UI/UX design',
  'Dashboards',
  'Mobile apps',
  'Web design',
  'Design systems',
  'Motion',
  'Branding',
]

export default function Home() {
  return (
    <main id="main">
      <Hero />

      <div className="ticker" aria-hidden="true">
        <div className="ticker__track">
          {[0, 1].map((copy) => (
            <ul className="ticker__group" key={copy}>
              {tickerItems.map((item) => (
                <li key={`${copy}-${item}`}>
                  {item}
                  <span>✳</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <SelectedWork />
      <About />
      <Services />
      <Experience />
      <Contact />
    </main>
  )
}
