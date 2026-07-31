import { ArrowUpRight, Check, Globe2, Leaf, MapPin, Route, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

const features = [
  { icon: Sparkles, title: 'Smart cargo matching', text: 'Find the best space in seconds.', color: 'blue' },
  { icon: MapPin, title: 'Live GPS tracking', text: 'See every shipment in motion.', color: 'emerald' },
  { icon: Leaf, title: 'Sustainable logistics', text: 'Move more with fewer empty miles.', color: 'violet' },
]

export function Brand({ light = false }) {
  return <Link className={`brand ${light ? 'brand-light' : ''}`} to="/login" aria-label="LoadLink login"><span className="brand-mark"><Route size={20} strokeWidth={2.8} /></span><span>Load<span>Link</span></span></Link>
}

function LogisticsArt() {
  return <div className="illustration" aria-label="Illustration of a delivery truck connected by routes" role="img">
    <div className="route route-one" /><div className="route route-two" /><div className="route route-three" /><span className="map-dot dot-one" /><span className="map-dot dot-two" /><span className="map-dot dot-three" />
    <div className="location location-one"><MapPin size={15} fill="currentColor" /></div><div className="location location-two"><MapPin size={13} fill="currentColor" /></div><div className="glow" />
    <div className="truck-scene"><div className="truck-cargo"><span>LOAD<br />LINK</span><i /><i /><i /></div><div className="truck-cab"><div className="windshield" /><div className="headlight" /></div><div className="truck-bumper" /><div className="wheel wheel-left"><b /></div><div className="wheel wheel-right"><b /></div></div>
    <div className="tracking-card"><span className="pulse" /><div><strong>Shipment in transit</strong><small>Arriving today, 4:30 PM</small></div><ArrowUpRight size={16} /></div>
    <div className="match-card"><span className="match-icon"><Check size={13} /></span><div><strong>Perfect match found</strong><small>18 km away</small></div></div>
  </div>
}

export default function AuthLayout({ children, cardClassName = '' }) {
  return <div className="page" id="top">
    <section className="showcase"><div className="world-map"><Globe2 /></div><div className="showcase-content"><Brand light /><div className="hero-copy"><span className="eyebrow"><span />AI-powered logistics platform</span><h2>Every empty space<br />has <em>value.</em></h2><p>Connecting transporters and businesses through intelligent cargo space sharing.</p></div><LogisticsArt /><div className="features">{features.map(({ icon: Icon, title, text, color }) => <article className="feature-card" key={title}><span className={`feature-icon ${color}`}><Icon size={18} /></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></div></section>
    <div className="auth-wrap"><div className="mobile-brand"><Brand /></div><main className={`login-card ${cardClassName}`}>{children}</main><footer>© 2026 LoadLink. All rights reserved.</footer></div>
  </div>
}
