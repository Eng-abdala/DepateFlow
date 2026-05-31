import { Navigate, Route, Routes } from 'react-router-dom'
import { DebateProvider } from './context/DebateContext'
import { Layout } from './components/Layout'
import { DebatePage } from './pages/DebatePage'
import { FormatSelectPage } from './pages/FormatSelectPage'
import { HomePage } from './pages/HomePage'
import { RemotePage } from './pages/RemotePage'

export default function App() {
  return (
    <DebateProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/formats" element={<FormatSelectPage />} />
          <Route path="/debate" element={<DebatePage />} />
          <Route path="/remote" element={<RemotePage />} />
          <Route path="*" element={<Navigate to="/formats" replace />} />
        </Route>
      </Routes>
    </DebateProvider>
  )
}
