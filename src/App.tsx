import { Routes, Route } from 'react-router'
import Layout from './components/Layout'
import Home from './pages/Home'
import NewReport from './pages/NewReport'
import Result from './pages/Result'
import History from './pages/History'
import Catalog from './pages/Catalog'
import Metrics from './pages/Metrics'
import Guide from './pages/Guide'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/nova-sprava" element={<NewReport />} />
        <Route path="/vysledok/:id" element={<Result />} />
        <Route path="/historia" element={<History />} />
        <Route path="/katalog" element={<Catalog />} />
        <Route path="/vykon" element={<Metrics />} />
        <Route path="/navod" element={<Guide />} />
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  )
}
