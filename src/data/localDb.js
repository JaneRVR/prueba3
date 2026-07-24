import STREAMERS from './seed'

const KEYS = {
  streamers: 'ta_streamers',
  leads: 'ta_leads',
  orders: 'ta_orders',
  seeded: 'ta_seeded',
}

function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key))
  } catch {
    return null
  }
}

function write(key, data) {
  localStorage.setItem(key, JSON.stringify(data))
}

function seedOnce() {
  if (localStorage.getItem(KEYS.seeded)) return
  write(KEYS.streamers, STREAMERS)
  write(KEYS.leads, [])
  write(KEYS.orders, [])
  write(KEYS.seeded, true)
}

export function getStreamers(filters = {}) {
  seedOnce()
  let list = read(KEYS.streamers) || []
  if (filters.game) {
    list = list.filter((s) => s.game.toLowerCase().includes(filters.game.toLowerCase()))
  }
  if (filters.search) {
    const q = filters.search.toLowerCase()
    list = list.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.username.toLowerCase().includes(q) ||
        s.game.toLowerCase().includes(q)
    )
  }
  if (filters.minPrice != null) {
    list = list.filter((s) => s.pricePerHour >= filters.minPrice)
  }
  if (filters.maxPrice != null) {
    list = list.filter((s) => s.pricePerHour <= filters.maxPrice)
  }
  if (filters.available !== undefined) {
    list = list.filter((s) => s.available === filters.available)
  }
  return list
}

export function getStreamerById(id) {
  seedOnce()
  const list = read(KEYS.streamers) || []
  return list.find((s) => s.id === id) || null
}

export function addAcademyLead(lead) {
  seedOnce()
  const leads = read(KEYS.leads) || []
  const entry = {
    id: 'lead_' + Date.now(),
    ...lead,
    createdAt: new Date().toISOString(),
  }
  leads.push(entry)
  write(KEYS.leads, leads)
  return entry
}

export function addSimulatedOrder(order) {
  seedOnce()
  const orders = read(KEYS.orders) || []
  const entry = {
    id: 'ord_' + Date.now(),
    ...order,
    status: 'simulated',
    createdAt: new Date().toISOString(),
  }
  orders.push(entry)
  write(KEYS.orders, orders)
  return entry
}

export function getLeads() {
  seedOnce()
  return read(KEYS.leads) || []
}

export function getOrders() {
  seedOnce()
  return read(KEYS.orders) || []
}
