import { Outlet } from 'react-router-dom'
import Sidebar from '@components/layout/Sidebar'
import TopBar from '@components/layout/TopBar'

const AppLayout = () => (
  <div className="app-shell">
    <Sidebar />
    <div className="app-content">
      <TopBar />
      <main className="page-slot">
        <Outlet />
      </main>
    </div>
  </div>
)

export default AppLayout
