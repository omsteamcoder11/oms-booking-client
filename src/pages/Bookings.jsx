import { useEffect, useState, useCallback } from 'react'
import {
  CreditCard, RefreshCw, AlertTriangle, Search,
  CheckCircle2, XCircle, Clock, Download, ChevronUp, ChevronDown
} from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const statusStyle = (s) => {
  if (!s) return 'bg-white/5 text-white/30 border border-white/10'
  const v = s.toLowerCase()
  if (v === 'completed') return 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
  if (v === 'dropped')   return 'bg-red-500/15 text-red-400 border border-red-500/20'
  return 'bg-amber-500/15 text-amber-400 border border-amber-500/20'
}

const StatusIcon = ({ status }) => {
  if (!status) return null
  const v = status.toLowerCase()
  if (v === 'completed') return <CheckCircle2 size={11} className="text-emerald-400" />
  if (v === 'dropped')   return <XCircle size={11} className="text-red-400" />
  return <Clock size={11} className="text-amber-400" />
}

export default function Bookings() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState('')
  const [search, setSearch]     = useState('')
  const [filter, setFilter]     = useState('All')
  const [sort, setSort]         = useState({ key: 'payment_completed_at', dir: 'desc' })
  const [page, setPage]         = useState(1)
  const PER_PAGE = 15

  const fetchBookings = useCallback(async () => {
    setLoading(true); setError('')
    try {
      const token = localStorage.getItem('adminToken')
      const headers = token ? { Authorization: `Bearer ${token}` } : {}
      const res = await fetch(`${API_URL}/api/admin/bookings`, { headers })
      if (!res.ok) throw new Error('Failed to fetch bookings')
      const data = await res.json()
      setBookings(data.bookings || [])
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchBookings() }, [fetchBookings])

  const filtered = bookings
    .filter(b => {
      if (filter === 'All') return true
      return (b.payment_status || '').toLowerCase() === filter.toLowerCase()
    })
    .filter(b => {
      const q = search.toLowerCase()
      return (
        (b.name  || '').toLowerCase().includes(q) ||
        (b.email || '').toLowerCase().includes(q) ||
        (b.phone || '').toLowerCase().includes(q) ||
        (b.razorpay_payment_id || '').toLowerCase().includes(q)
      )
    })
    .sort((a, b) => {
      const getVal = (row) => {
        if (sort.key === 'payment_completed_at') {
          return row.payment_completed_at || row.created_at || ''
        }
        return row[sort.key] ?? ''
      }
      const av = getVal(a)
      const bv = getVal(b)
      if (av < bv) return sort.dir === 'asc' ? -1 : 1
      if (av > bv) return sort.dir === 'asc' ? 1 : -1
      return 0
    })

  const totalPages = Math.ceil(filtered.length / PER_PAGE)
  const paginated  = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  const toggleSort = (key) => {
    setSort(s => s.key === key ? { key, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: 'desc' })
    setPage(1)
  }

  const SortIcon = ({ col }) => {
    if (sort.key !== col) return <ChevronUp size={10} className="text-white/15" />
    return sort.dir === 'asc'
      ? <ChevronUp size={10} className="text-orange-400" />
      : <ChevronDown size={10} className="text-orange-400" />
  }

  const total     = bookings.length
  const completed = bookings.filter(b => (b.payment_status || '').toLowerCase() === 'completed').length
  const pending   = bookings.filter(b => (b.payment_status || '').toLowerCase() === 'pending').length
  const dropped   = bookings.filter(b => (b.payment_status || '').toLowerCase() === 'dropped').length
  const revenue   = bookings
    .filter(b => (b.payment_status || '').toLowerCase() === 'completed')
    .reduce((sum, b) => sum + (Number(b.amount) || 299), 0)

  const exportCSV = () => {
    const headers = ['ID', 'Name', 'Email', 'Phone', 'Payment ID', 'Amount', 'Status', 'Attempts', 'Date']
    const rows = filtered.map(b => [
      b.id, b.name, b.email, b.phone,
      b.razorpay_payment_id, b.amount || 299,
      b.payment_status,
      b.attempts || 0,
      new Date(b.payment_completed_at || b.created_at).toLocaleString('en-IN')
    ])
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url  = URL.createObjectURL(blob)
    const a    = document.createElement('a'); a.href = url; a.download = 'bookings.csv'; a.click()
    URL.revokeObjectURL(url)
  }

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  if (error) return (
    <div className="flex flex-col items-center justify-center h-64 gap-4 px-4 text-center">
      <AlertTriangle className="text-orange-500" size={32} />
      <p className="text-white/40 text-sm font-bold">Could not load bookings</p>
      <p className="text-white/20 text-xs">{error}</p>
      <button onClick={fetchBookings}
        className="flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/30 text-orange-500 rounded-xl text-xs font-black uppercase">
        <RefreshCw size={12} /> Retry
      </button>
    </div>
  )

  return (
    <div className="space-y-4 sm:space-y-6">

      {/* Header */}
      <div className="flex items-start sm:items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">Bookings</h1>
          <p className="text-white/30 text-[10px] sm:text-xs font-semibold uppercase tracking-widest mt-1">Payment Records</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={exportCSV}
            className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 bg-[#1e2530] hover:bg-[#252d3a] border border-white/10 text-white/50 hover:text-white rounded-xl text-[10px] sm:text-xs font-bold uppercase transition-all">
            <Download size={12} /> <span className="hidden xs:inline">Export</span>
          </button>
          <button onClick={fetchBookings}
            className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 bg-[#1e2530] hover:bg-[#252d3a] border border-white/10 text-white/50 hover:text-white rounded-xl text-[10px] sm:text-xs font-bold uppercase transition-all">
            <RefreshCw size={12} /> <span className="hidden xs:inline">Refresh</span>
          </button>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        {[
          { label: 'Total',     value: total,                                 color: '#EA580C' },
          { label: 'Completed', value: completed,                             color: '#22c55e' },
          { label: 'Pending',   value: pending,                               color: '#f59e0b' },
          { label: 'Dropped',   value: dropped,                               color: '#ef4444' },
          { label: 'Revenue',   value: `₹${revenue.toLocaleString('en-IN')}`, color: '#3b82f6' },
        ].map(s => (
          <div key={s.label} className="bg-[#1e2530] border border-white/10 rounded-2xl p-3 sm:p-5 flex flex-col gap-1">
            <p className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest" style={{ color: s.color }}>{s.label}</p>
            <p className="text-white text-xl sm:text-2xl font-black">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Filters + Search */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          {['All', 'Completed', 'Pending', 'Dropped'].map(f => (
            <button key={f} onClick={() => { setFilter(f); setPage(1) }}
              className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[10px] sm:text-[11px] font-black uppercase tracking-wider transition-all ${
                filter === f
                  ? 'bg-orange-500 text-white'
                  : 'bg-[#1e2530] border border-white/10 text-white/40 hover:text-white'
              }`}>
              {f}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 bg-[#1e2530] border border-white/10 rounded-xl px-3 py-2 w-full sm:w-auto sm:min-w-[200px] sm:ml-auto">
          <Search size={13} className="text-white/30 shrink-0" />
          <input
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1) }}
            placeholder="Search name, email, phone…"
            className="bg-transparent text-white text-xs font-semibold outline-none placeholder:text-white/20 w-full"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-[#1e2530] border border-white/10 rounded-2xl overflow-hidden">
        <div className="px-4 sm:px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <p className="text-white font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center gap-2">
            <CreditCard size={14} className="text-orange-500" /> All Bookings
          </p>
          <span className="text-white/30 text-xs">{filtered.length} records</span>
        </div>

        {/* Mobile Card View */}
        <div className="block sm:hidden divide-y divide-white/5">
          {paginated.length === 0 ? (
            <div className="py-16 text-center text-white/20 text-xs font-bold uppercase tracking-widest">
              No bookings found
            </div>
          ) : paginated.map(b => (
            <div key={b.id} className="p-4 space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-white font-bold text-sm">{b.name || '—'}</p>
                  <p className="text-white/40 text-xs">{b.email}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[9px] font-bold uppercase border shrink-0 ${statusStyle(b.payment_status)}`}>
                    <StatusIcon status={b.payment_status} />
                    {b.payment_status || 'Unknown'}
                  </span>
                  {Number(b.attempts) > 0 && (
                    <span className="bg-orange-500/10 text-orange-400 border border-orange-500/20 text-[9px] font-black px-2 py-0.5 rounded-full">
                      {b.attempts}x attempts
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-4 flex-wrap">
                <span className="text-white/50 text-xs">{b.phone || '—'}</span>
                <span className="text-white font-bold text-xs">₹{b.amount || 299}</span>
                {(b.payment_completed_at || b.created_at) && (
                  <span className="text-white/30 text-[10px]">
                    {new Date(b.payment_completed_at || b.created_at).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: '2-digit' })}
                  </span>
                )}
              </div>
              {b.razorpay_payment_id && (
                <span className="font-mono text-[10px] text-orange-400 bg-orange-500/10 px-2 py-0.5 rounded inline-block">
                  {b.razorpay_payment_id}
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Desktop Table */}
        <div className="hidden sm:block overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5">
                {[
                  { key: 'id',                   label: '#' },
                  { key: 'name',                 label: 'Name' },
                  { key: 'email',                label: 'Email' },
                  { key: 'phone',                label: 'Phone' },
                  { key: 'razorpay_payment_id',  label: 'Payment ID' },
                  { key: 'amount',               label: 'Amount' },
                  { key: 'payment_status',       label: 'Status' },
                  { key: 'attempts',             label: 'Attempts' },
                  { key: 'payment_completed_at', label: 'Date' },
                ].map(col => (
                  <th key={col.key}
                    onClick={() => toggleSort(col.key)}
                    className="text-left text-[10px] font-black text-white/25 uppercase tracking-widest py-3 px-4 cursor-pointer hover:text-white/50 transition-colors select-none">
                    <span className="flex items-center gap-1">{col.label}<SortIcon col={col.key} /></span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-16 text-center text-white/20 text-xs font-bold uppercase tracking-widest">
                    No bookings found
                  </td>
                </tr>
              ) : paginated.map(b => (
                <tr key={b.id} className="hover:bg-white/[0.03] transition-colors">
                  <td className="py-3 px-4 text-white/30 text-xs">{b.id}</td>
                  <td className="py-3 px-4 text-white font-semibold text-xs">{b.name || '—'}</td>
                  <td className="py-3 px-4 text-white/50 text-xs">{b.email}</td>
                  <td className="py-3 px-4 text-white/50 text-xs">{b.phone || '—'}</td>
                  <td className="py-3 px-4">
                    {b.razorpay_payment_id
                      ? <span className="font-mono text-[10px] text-orange-400 bg-orange-500/10 px-2 py-0.5 rounded">{b.razorpay_payment_id}</span>
                      : <span className="text-white/20 text-xs">—</span>
                    }
                  </td>
                  <td className="py-3 px-4 text-white font-bold text-xs">₹{b.amount || 299}</td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase border ${statusStyle(b.payment_status)}`}>
                      <StatusIcon status={b.payment_status} />
                      {b.payment_status || 'Unknown'}
                    </span>
                  </td>
                  {/* ✅ Attempts column */}
                  <td className="py-3 px-4 text-center">
                    {Number(b.attempts) > 0 ? (
                      <span className="bg-orange-500/10 text-orange-400 border border-orange-500/20 text-[10px] font-black px-2.5 py-1 rounded-full">
                        {b.attempts}x
                      </span>
                    ) : (
                      <span className="text-white/20 text-xs">—</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-white/30 text-xs">
                    {(b.payment_completed_at || b.created_at)
                      ? new Date(b.payment_completed_at || b.created_at).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: '2-digit' })
                      : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="px-4 sm:px-6 py-4 border-t border-white/5 flex items-center justify-between flex-wrap gap-3">
            <span className="text-white/25 text-xs font-bold">
              Page {page} of {totalPages}
            </span>
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                className="px-2.5 sm:px-3 py-1.5 bg-[#252d3a] border border-white/10 text-white/50 hover:text-white rounded-lg text-xs font-bold disabled:opacity-30 transition-all">
                Prev
              </button>
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const p = page <= 3 ? i + 1 : page - 2 + i
                if (p < 1 || p > totalPages) return null
                return (
                  <button key={p} onClick={() => setPage(p)}
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg text-xs font-black transition-all ${
                      p === page ? 'bg-orange-500 text-white' : 'bg-[#252d3a] border border-white/10 text-white/40 hover:text-white'
                    }`}>
                    {p}
                  </button>
                )
              })}
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                className="px-2.5 sm:px-3 py-1.5 bg-[#252d3a] border border-white/10 text-white/50 hover:text-white rounded-lg text-xs font-bold disabled:opacity-30 transition-all">
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}