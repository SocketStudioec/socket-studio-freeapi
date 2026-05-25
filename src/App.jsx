import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ApiServices from './components/ApiServices'
import ComplianceSection from './components/ComplianceSection'
import HowItWorks from './components/HowItWorks'
import CodeExamples from './components/CodeExamples'
import TokenForms from './components/TokenForms'
import FAQ from './components/FAQ'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-[100dvh] bg-navy-900">
      <Navbar />
      <main>
        <Hero />
        <ApiServices />
        <ComplianceSection />
        <HowItWorks />
        <CodeExamples />
        <TokenForms />
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}
