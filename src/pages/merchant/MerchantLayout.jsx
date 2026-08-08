import { Outlet, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { Navbar, Sidebar } from '../../components/merchant/DashboardComponents'

export default function MerchantLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { pathname } = useLocation()
  return <div className="merchant-dashboard"><Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} activePath={pathname} /><div className="merchant-main"><Navbar onMenu={() => setSidebarOpen(true)} /><main className="merchant-content"><Outlet /></main></div><div className={`sidebar-overlay ${sidebarOpen ? 'visible' : ''}`} onClick={() => setSidebarOpen(false)} /></div>
}
