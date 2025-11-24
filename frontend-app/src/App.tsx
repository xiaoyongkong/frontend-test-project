import { Route, Routes } from 'react-router-dom'
import AppLayout from '@components/layout/AppLayout'
import Dashboard from '@pages/Dashboard'
import Missions from '@pages/Missions'
import Collections from '@pages/Collections'
import Labs from '@pages/Labs'
import './App.css'

const App = () => (
  <Routes>
    <Route element={<AppLayout />}>
      <Route path="/" element={<Dashboard />} />
      <Route path="/missions" element={<Missions />} />
      <Route path="/collections" element={<Collections />} />
      <Route path="/labs" element={<Labs />} />
    </Route>
  </Routes>
)

export default App
