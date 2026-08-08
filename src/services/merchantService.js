/** @typedef {{id:string, name:string}} Merchant */
/** @typedef {{id:string, company:string, rating:number, verified:boolean}} Transporter */
/** @typedef {{id:string, registration:string, type:string, capacity:number}} Truck */
/** @typedef {{cargoType:string, weight:number, pickupLocation:string, destination:string, requiredDate:string}} Cargo */
/** @typedef {{id:string, merchantId:string, transporterId:string, cargoType:string, weight:number, pickupLocation:string, destination:string, requiredDate:string, price:number, status:string, vehicleId:string, createdAt:string, estimatedDelivery:string}} Shipment */
/** @typedef {{shipmentId:string, transporterId:string}} Booking */
/** @typedef {{shipmentId:string, currentLocation:string, distanceRemaining:string, lastUpdated:string}} TrackingData */

const storageKey = 'loadlink-merchant-shipments'
const bookingStorageKey = 'loadlink-merchant-bookings'
const searchStorageKey = 'loadlink-merchant-recent-searches'
const transporters = [
  { id: 'tr-1', company: 'Shree Logistics', rating: 4.9, verified: true, registration: 'TN 09 AB 1234', type: '14 ft Truck', capacity: 4.5, eta: '8 hours', price: 12500, route: 'Chennai → Madurai', reliability: '98% on-time deliveries' },
  { id: 'tr-2', company: 'Southern Freight Co.', rating: 4.8, verified: true, registration: 'TN 38 CD 7402', type: '20 ft Container', capacity: 2.8, eta: '10 hours', price: 10950, route: 'Chennai → Madurai', reliability: '96% on-time deliveries' },
  { id: 'tr-3', company: 'SwiftLine Transport', rating: 4.7, verified: true, registration: 'KA 01 MX 8891', type: '17 ft Truck', capacity: 6, eta: '9 hours', price: 13750, route: 'Chennai → Madurai', reliability: '95% on-time deliveries' },
]
const wait = (value) => new Promise((resolve) => window.setTimeout(() => resolve(value), 350))
const readShipments = () => { try { return (JSON.parse(localStorage.getItem(storageKey)) || []).filter((shipment) => !['LL20489', 'LL20476', 'LL20398'].includes(shipment.id)) } catch { return [] } }
const writeShipments = (shipments) => localStorage.setItem(storageKey, JSON.stringify(shipments))
const readBookings = () => {
  try {
    const bookings = JSON.parse(localStorage.getItem(bookingStorageKey)) || []
    // Remove bookings created by the previous demo-only seed data; confirmed bookings use timestamp-based IDs.
    return bookings.filter((booking) => !/^booking-[1-5]$/.test(booking.id))
  } catch { return [] }
}
const writeBookings = (bookings) => localStorage.setItem(bookingStorageKey, JSON.stringify(bookings))
const readRecentSearches = () => { try { return JSON.parse(localStorage.getItem(searchStorageKey)) || [] } catch { return [] } }
export const formatPrice = (price) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price)
export const getTransporter = (id) => transporters.find((transporter) => transporter.id === id)
export const getShipments = () => wait(readShipments())
export const getShipment = (id) => wait(readShipments().find((shipment) => shipment.id === id))
export const getBookings = () => wait(readBookings())
export const getBooking = (id) => wait(readBookings().find((booking) => booking.id === id || booking.bookingId === id))
export const getRecentSearches = () => wait(readRecentSearches())
export const saveRecentSearch = async (search) => {
  const key = `${search.pickupLocation}-${search.destination}-${search.cargoType}-${search.weight}`
  const searches = [search, ...readRecentSearches().filter((item) => `${item.pickupLocation}-${item.destination}-${item.cargoType}-${item.weight}` !== key)].slice(0, 3)
  localStorage.setItem(searchStorageKey, JSON.stringify(searches))
  return wait(searches)
}
export const getDashboardStats = async () => {
  const shipments = readShipments(); const bookings = readBookings()
  return wait({ availableTrucks: transporters.length, activeShipments: shipments.filter((shipment) => ['Confirmed', 'In Transit'].includes(shipment.status)).length, moneySaved: 0, co2Saved: 0, recentBookings: bookings.slice(0, 3), activeShipment: shipments.find((shipment) => ['Confirmed', 'In Transit'].includes(shipment.status)) || null })
}
export const getAIRecommendation = () => wait({ isMock: true, match: 94, transporter: transporters[0], reasons: ['Best available price', 'Enough cargo capacity', 'Fastest estimated delivery'] })
export const searchAvailableCargoSpace = async (criteria) => {
  const noResult = /no\s*result|nowhere/i.test(`${criteria.pickupLocation} ${criteria.destination}`)
  return wait(noResult ? [] : transporters.filter((transporter) => transporter.capacity >= Number(criteria.weight || 0)))
}
export const createBooking = async ({ transporterId, cargo }) => {
  const transporter = getTransporter(transporterId)
  const id = `LL${Math.floor(1000 + Math.random() * 9000)}`
  const shipment = { id, merchantId: 'merchant-1', transporterId, cargoType: cargo.cargoType, weight: Number(cargo.weight), pickupLocation: cargo.pickupLocation, destination: cargo.destination, requiredDate: cargo.requiredDate, price: transporter.price, status: 'Confirmed', vehicleId: transporter.registration, createdAt: new Date().toISOString().slice(0, 10), estimatedDelivery: cargo.requiredDate }
  const shipments = [shipment, ...readShipments()]
  writeShipments(shipments)
  const booking = { id: `booking-${Date.now()}`, bookingId: `BK${Math.floor(1000 + Math.random() * 9000)}`, merchantId: 'merchant-1', transporterId, transporterName: transporter.company, shipmentId: shipment.id, pickupLocation: cargo.pickupLocation, destination: cargo.destination, cargoType: cargo.cargoType, weight: Number(cargo.weight), vehicleType: transporter.type, price: transporter.price, bookingDate: shipment.createdAt, requiredDate: cargo.requiredDate, status: 'CONFIRMED' }
  writeBookings([booking, ...readBookings()])
  return wait({ booking, shipment })
}
export const cancelShipment = async (id) => {
  const shipments = readShipments().map((shipment) => shipment.id === id ? { ...shipment, status: 'Cancelled' } : shipment)
  writeShipments(shipments)
  return wait(shipments.find((shipment) => shipment.id === id))
}
export const cancelBooking = async (id) => {
  const bookings = readBookings().map((booking) => booking.id === id ? { ...booking, status: 'CANCELLED' } : booking)
  writeBookings(bookings)
  return wait(bookings.find((booking) => booking.id === id))
}
export const getTrackingData = (shipment) => wait({ shipmentId: shipment.id, currentLocation: shipment.status === 'In Transit' ? 'Near Salem, Tamil Nadu' : shipment.pickupLocation, distanceRemaining: shipment.status === 'In Transit' ? '142 km remaining' : 'Awaiting pickup', lastUpdated: 'Updated 12 minutes ago' })
