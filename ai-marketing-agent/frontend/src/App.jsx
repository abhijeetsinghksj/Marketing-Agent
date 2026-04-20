import { Link, Route, Routes } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import SEO from './pages/SEO'
import SocialMedia from './pages/SocialMedia'
import PPCAds from './pages/PPCAds'
import Infographics from './pages/Infographics'

const links = [
  ['/', 'Dashboard'],
  ['/seo', 'SEO'],
  ['/social', 'Social'],
  ['/ppc', 'PPC'],
  ['/infographics', 'Infographics'],
]

export default function App() {
  return (
    <div className="min-h-screen p-6">
      <nav className="mb-6 flex gap-4">
        {links.map(([to, label]) => (
          <Link key={to} to={to} className="rounded bg-white px-3 py-2 shadow">
            {label}
          </Link>
        ))}
      </nav>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/seo" element={<SEO />} />
        <Route path="/social" element={<SocialMedia />} />
        <Route path="/ppc" element={<PPCAds />} />
        <Route path="/infographics" element={<Infographics />} />
      </Routes>
    </div>
  )
}
