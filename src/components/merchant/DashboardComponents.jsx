import { useState } from 'react'
import { Bell, BookOpen, CalendarDays, ChevronDown, CircleHelp, ClipboardList, Download, LocateFixed, LogOut, MapPin, Menu, Package, Search, Truck, X } from 'lucide-react'
import { NavLink, useNavigate } from 'react-router-dom'
import { Brand } from '../auth/AuthLayout'

export function Sidebar({ open, onClose, activePath }) {
  const items = [[Package, 'Dashboard', '/merchant/dashboard'], [Search, 'Search Cargo Space', '/merchant/search-cargo'], [ClipboardList, 'My Bookings', '/merchant/bookings'], [Truck, 'My Shipments', '/merchant/shipments'], [LocateFixed, 'Live Tracking', '/merchant/tracking']]
  return <aside className={`merchant-sidebar ${open ? 'open' : ''}`}><div className="sidebar-top"><Brand /><button className="sidebar-close" onClick={onClose} type="button" aria-label="Close navigation"><X size={18} /></button></div><nav>{items.map(([Icon, label, path]) => <NavLink className={`sidebar-item ${activePath === path || activePath.startsWith(`${path}/`) || (path === '/merchant/search-cargo' && activePath.startsWith('/merchant/book/')) ? 'active' : ''}`} to={path} onClick={onClose} key={label}><Icon size={18} /><span>{label}</span></NavLink>)}</nav><button className="sidebar-logout" type="button"><LogOut size={18} />Logout</button></aside>
}

export function Navbar({ onMenu }) {
  const [profileOpen, setProfileOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const notices = [['Space Available', '4.5 tons available on Chennai → Madurai'], ['Shipment Delivered', 'BK-20187 reached Bengaluru safely'], ['Booking Accepted', 'Your Mumbai → Pune booking was accepted'], ['Payment Received', 'Invoice INV-4832 is ready to download']]
  return <header className="merchant-navbar"><button className="menu-toggle" onClick={onMenu} type="button" aria-label="Open navigation"><Menu size={20} /></button><label className="dashboard-search"><Search size={18} /><input placeholder="Search shipments, trucks or bookings" /></label><div className="navbar-actions"><span className="current-date"><CalendarDays size={15} />Tuesday, 4 August</span><div className="header-notifications"><button className="notification-button" onClick={() => setNotificationsOpen((open) => !open)} type="button" aria-label="Notifications" aria-expanded={notificationsOpen}><Bell size={19} /><i /></button>{notificationsOpen && <section className="header-notification-dropdown"><strong>Notifications</strong>{notices.map(([title, copy]) => <button type="button" key={title}><b>{title}</b><span>{copy}</span></button>)}</section>}</div><div className="profile-menu"><button className="profile-button" onClick={() => setProfileOpen((open) => !open)} type="button" aria-expanded={profileOpen}><span>RK</span><div><strong>Raj Kumar</strong><small>Merchant</small></div><ChevronDown size={15} /></button>{profileOpen && <div className="profile-dropdown"><button type="button">My Profile</button><button type="button">Workspace Settings</button><button type="button">Sign Out</button></div>}</div></div></header>
}

export function HeroCard() {
  return <section className="merchant-hero"><div><p>Good Morning, Raj Kumar <span role="img" aria-label="waving hand">👋</span></p><h1>Need to transport goods today?</h1><span>Search available trucks with empty cargo space and save transportation costs.</span><div className="hero-buttons"><button className="merchant-primary" type="button"><Search size={16} />Search Cargo Space</button><button className="merchant-secondary" type="button"><LocateFixed size={16} />Track Shipment</button></div></div><div className="hero-art" aria-hidden="true"><span className="hero-route route-a" /><span className="hero-route route-b" /><span className="hero-package"><Package size={27} /></span><span className="hero-truck"><Truck size={42} /></span><i className="hero-dot dot-a" /><i className="hero-dot dot-b" /></div></section>
}

export function StatCard({ icon: Icon, label, value, tone }) {
  return <article className="merchant-stat"><span className={`merchant-stat-icon ${tone}`}><Icon size={20} /></span><div><p>{label}</p><strong>{value}</strong></div></article>
}

export function SearchPanel() {
  const fields = [['Pickup Location', 'Chennai, Tamil Nadu'], ['Destination', 'Madurai, Tamil Nadu'], ['Cargo Type', 'Select cargo type'], ['Weight', 'e.g. 2.5 tons'], ['Required Date', 'Select date']]
  return <section className="merchant-card search-panel"><div className="section-heading"><div><h2>Find cargo space</h2><p>Compare available capacity from verified transporters.</p></div></div><div className="cargo-fields">{fields.map(([label, placeholder], index) => <label key={label}><span>{label}</span><div>{index < 2 && <MapPin size={16} />}{index === 4 && <CalendarDays size={16} />}<input placeholder={placeholder} /></div></label>)}<button className="merchant-primary search-submit" type="button"><Search size={16} />Search Available Space</button></div></section>
}

export function AISuggestionCard() {
  return <section className="ai-suggestion"><div className="ai-title"><span>✦</span><div><h2>AI Cargo Match</h2><p>Best value option based on your route.</p></div></div><p className="ai-copy">A transporter heading from <strong>Chennai to Madurai</strong> has <strong>4.5 tons</strong> available.</p><div className="ai-metrics"><div><span>Estimated savings</span><strong>₹2,350</strong></div><div><span>Estimated ETA</span><strong>6 Hours</strong></div></div><button className="merchant-primary" type="button">Book Now</button></section>
}

export function TruckCard({ truck }) {
  return <article className="truck-card"><div className="truck-card-top"><span className="truck-card-icon"><Truck size={21} /></span><span className="rating">★ {truck.rating}</span></div><h3>{truck.number}</h3><p>{truck.company}</p><div className="truck-route"><MapPin size={14} />{truck.route}</div><div className="truck-details"><span><small>Capacity</small><strong>{truck.capacity}</strong></span><span><small>ETA</small><strong>{truck.eta}</strong></span><span><small>Price</small><strong>{truck.price}</strong></span></div><button className="truck-book" type="button">Book Now</button></article>
}

export function ShipmentTimeline() {
  const steps = [['Booking Confirmed', true], ['Goods Loaded', true], ['In Transit', true], ['Delivered', false]]
  return <section className="merchant-card shipment-card"><div className="section-heading"><div><h2>Live shipment</h2><p>BK-20489 · Chennai → Madurai</p></div><span className="status-badge transit">In Transit</span></div><div className="shipment-progress"><span style={{ width: '68%' }} /></div><div className="timeline">{steps.map(([label, complete], index) => <div className={complete ? 'complete' : ''} key={label}><i>{complete ? '✓' : index + 1}</i><span>{label}</span></div>)}</div><div className="shipment-meta"><span><small>Current location</small><strong>Near Salem, Tamil Nadu</strong></span><span><small>Estimated arrival</small><strong>Today, 7:30 PM</strong></span></div></section>
}

export function TrackingMap() {
  return <section className="merchant-card tracking-map"><div className="section-heading"><div><h2>Live Truck Tracking</h2><p>TN 09 AB 1234 · Shree Logistics</p></div><button type="button">Open map</button></div><div className="map-placeholder"><span className="map-road road-one" /><span className="map-road road-two" /><i className="map-pin start" /><i className="map-pin end" /><span className="map-truck"><Truck size={17} /></span><small>Google Maps preview</small></div><div className="map-status"><span><i className="green-dot" />On schedule</span><strong>ETA 6h 15m</strong><span>Light traffic</span></div></section>
}

export function BookingTable({ bookings }) {
  return <section className="merchant-card booking-table"><div className="section-heading"><div><h2>Recent bookings</h2><p>Your latest cargo space reservations.</p></div><button type="button">View all</button></div><div className="table-scroll"><table><thead><tr><th>Booking ID</th><th>Truck</th><th>Destination</th><th>Weight</th><th>Status</th><th>Action</th></tr></thead><tbody>{bookings.map((booking) => <tr key={booking.id}><td><strong>{booking.id}</strong></td><td>{booking.truck}</td><td>{booking.destination}</td><td>{booking.weight}</td><td><span className={`status-badge ${booking.statusClass}`}>{booking.status}</span></td><td><button type="button">View</button></td></tr>)}</tbody></table></div></section>
}

export function ActivityCard() {
  const activities = ['Booking confirmed for Chennai → Madurai', 'Truck started from Chennai', 'Driver reached Salem', 'ETA updated to 7:30 PM', 'Payment successful']
  return <section className="merchant-card activity-card merchant-activity"><div className="section-heading"><div><h2>Recent activity</h2><p>Updates from your shipments.</p></div></div><div className="activity-list">{activities.map((activity, index) => <div key={activity}><i>{index === 0 ? '✓' : ''}</i><span>{activity}</span><small>{index + 1}h ago</small></div>)}</div></section>
}

export function ActivityAndNotifications() {
  const activities = ['Booking confirmed for Chennai → Madurai', 'Truck started from Chennai', 'Driver reached Salem', 'ETA updated to 7:30 PM', 'Payment successful']
  const notices = [['Space Available', '4.5 tons available on Chennai → Madurai', 'blue'], ['Shipment Delivered', 'BK-20187 reached Bengaluru safely', 'green'], ['Booking Accepted', 'Your Mumbai → Pune booking was accepted', 'violet'], ['Payment Received', 'Invoice INV-4832 is ready to download', 'amber']]
  return <div className="merchant-bottom-grid"><section className="merchant-card activity-card"><div className="section-heading"><div><h2>Recent activity</h2><p>Updates from your shipments.</p></div></div><div className="activity-list">{activities.map((activity, index) => <div key={activity}><i>{index === 0 ? '✓' : ''}</i><span>{activity}</span><small>{index + 1}h ago</small></div>)}</div></section><section className="merchant-card notification-list"><div className="section-heading"><div><h2>Notifications</h2><p>Stay on top of your cargo.</p></div></div>{notices.map(([title, description, tone]) => <article key={title}><span className={tone}><Bell size={15} /></span><div><strong>{title}</strong><p>{description}</p></div></article>)}</section></div>
}

export function QuickActions() {
  return <aside className="quick-actions merchant-card"><h2>Quick actions</h2>{[[BookOpen, 'Book Cargo'], [LocateFixed, 'Track Shipment'], [Download, 'Download Invoice'], [CircleHelp, 'Support']].map(([Icon, label]) => <button key={label} type="button"><span><Icon size={16} /></span>{label}</button>)}</aside>
}

export function DashboardFooter() { return <footer className="merchant-footer">© 2026 LoadLink <span>AI Powered Logistics Platform</span></footer> }
