import Nav from './sections/Nav'
import Hero from './sections/Hero'
import Problem from './sections/Problem'
import HowItWorks from './sections/HowItWorks'
import Setup from './sections/Setup'
import Proof from './sections/Proof'
import Compare from './sections/Compare'
import MultiRepo from './sections/MultiRepo'
import Agents from './sections/Agents'
import Limits from './sections/Limits'
import Waitlist from './sections/Waitlist'
import Footer from './sections/Footer'

export default function App() {
  return (
    <div className="min-h-full">
      <Nav />
      <main>
        <Hero />
        <Problem />
        <HowItWorks />
        <Setup />
        <Proof />
        <Compare />
        <MultiRepo />
        <Agents />
        <Limits />
        <Waitlist />
      </main>
      <Footer />
    </div>
  )
}
