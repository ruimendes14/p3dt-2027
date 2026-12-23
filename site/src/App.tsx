import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import Home from './pages/Home'

const About = lazy(() => import('./pages/About'))
const Programme = lazy(() => import('./pages/Programme'))
const Speakers = lazy(() => import('./pages/Speakers'))
const Registration = lazy(() => import('./pages/Registration'))
const PracticalInfo = lazy(() => import('./pages/PracticalInfo'))
const History = lazy(() => import('./pages/History'))
const DesignSystem = lazy(() => import('./pages/DesignSystem'))
const NotFound = lazy(() => import('./pages/NotFound'))

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Suspense fallback={<div className="min-h-screen bg-cream" />}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="sobre" element={<About />} />
            <Route path="programa" element={<Programme />} />
            <Route path="oradores" element={<Speakers />} />
            <Route path="inscricoes" element={<Registration />} />
            <Route path="informacoes-uteis" element={<PracticalInfo />} />
            <Route path="informacao-util" element={<Navigate to="/informacoes-uteis" replace />} />
            <Route path="historico" element={<History />} />
            <Route path="identidade" element={<DesignSystem />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
