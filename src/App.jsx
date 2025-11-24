import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import BusinessGroups from './components/BusinessGroups'
import Products from './components/Products'
import Locations from './components/Locations'
import WhyUs from './components/WhyUs'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <About />
      <BusinessGroups />
      <Products />
      <Locations />
      <WhyUs />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
