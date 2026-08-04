import { useState } from 'react'
import { CircleDollarSign, Leaf, PackageCheck, Truck } from 'lucide-react'
import { ActivityAndNotifications, AISuggestionCard, BookingTable, DashboardFooter, HeroCard, Navbar, QuickActions, SearchPanel, ShipmentTimeline, Sidebar, StatCard, TrackingMap, TruckCard } from '../../components/merchant/DashboardComponents'

const stats = [
  { icon: Truck, label: 'Available Trucks', value: '24', tone: 'blue' },
  { icon: PackageCheck, label: 'Active Shipments', value: '8', tone: 'emerald' },
  { icon: CircleDollarSign, label: 'Money Saved', value: '₹48,250', tone: 'violet' },
  { icon: Leaf, label: 'CO₂ Saved', value: '1.8 Tons', tone: 'mint' },
]

const trucks = [
  { number: 'TN 09 AB 1234', company: 'Shree Logistics', route: 'Chennai → Madurai', capacity: '4.5 tons', eta: '6 hours', rating: '4.9', price: '₹8,400' },
  { number: 'TN 38 CD 7402', company: 'Southern Freight Co.', route: 'Chennai → Trichy', capacity: '2.8 tons', eta: '4 hours', rating: '4.8', price: '₹6,950' },
  { number: 'KA 01 MX 8891', company: 'SwiftLine Transport', route: 'Bengaluru → Chennai', capacity: '6.0 tons', eta: '7 hours', rating: '4.7', price: '₹11,200' },
]

const bookings = [
  { id: 'BK-20489', truck: 'TN 09 AB 1234', destination: 'Madurai', weight: '3.2 tons', status: 'In Transit', statusClass: 'transit' },
  { id: 'BK-20476', truck: 'TN 38 CD 7402', destination: 'Trichy', weight: '1.5 tons', status: 'Confirmed', statusClass: 'confirmed' },
  { id: 'BK-20398', truck: 'KA 01 MX 8891', destination: 'Bengaluru', weight: '4.0 tons', status: 'Delivered', statusClass: 'delivered' },
]

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  return <div className="merchant-dashboard"><Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} /><div className="merchant-main"><Navbar onMenu={() => setSidebarOpen(true)} /><main className="merchant-content"><HeroCard /><section className="merchant-section"><div className="section-heading"><div><h2>Quick stats</h2><p>A snapshot of your logistics activity.</p></div><span className="updated-time">Updated just now</span></div><div className="merchant-stats-grid">{stats.map((stat) => <StatCard {...stat} key={stat.label} />)}</div></section><div className="merchant-workspace"><div className="merchant-primary-column"><SearchPanel /><section className="merchant-section"><div className="section-heading"><div><h2>Available trucks</h2><p>Verified transporters with space on your routes.</p></div><button type="button">View all trucks</button></div><div className="available-trucks">{trucks.map((truck) => <TruckCard truck={truck} key={truck.number} />)}</div></section><div className="merchant-dual-grid"><ShipmentTimeline /><TrackingMap /></div><BookingTable bookings={bookings} /><ActivityAndNotifications /><DashboardFooter /></div><div className="merchant-right-column"><AISuggestionCard /><QuickActions /></div></div></main></div><div className={`sidebar-overlay ${sidebarOpen ? 'visible' : ''}`} onClick={() => setSidebarOpen(false)} /></div>
}
