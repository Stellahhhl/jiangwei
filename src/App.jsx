import Nav from './components/Nav/Nav.jsx'
import Hero from './components/Hero/Hero.jsx'
import Film from './components/Film/Film.jsx'
import Problem from './components/Problem/Problem.jsx'
import TripleDefense from './components/TripleDefense/TripleDefense.jsx'
import Materials from './components/Materials/Materials.jsx'
import Technology from './components/Technology/Technology.jsx'
import Heritage from './components/Heritage/Heritage.jsx'
import DayInLife from './components/DayInLife/DayInLife.jsx'
import Compare from './components/Compare/Compare.jsx'
import Story from './components/Story/Story.jsx'
import Business from './components/Business/Business.jsx'
import Roadmap from './components/Roadmap/Roadmap.jsx'
import CTA from './components/CTA/CTA.jsx'
import Footer from './components/Footer/Footer.jsx'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Film />
        <Problem />
        <TripleDefense />
        <Materials />
        <Technology />
        <Heritage />
        <DayInLife />
        <Compare />
        <Story />
        <Business />
        <Roadmap />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
