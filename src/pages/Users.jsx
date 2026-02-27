import { useState, useEffect, useCallback } from 'react'
import { Search, RefreshCw, AlertTriangle, Building2, MapPin, ChevronUp, ChevronDown } from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const PaymentBadge = ({ status }) => {
  const map = {
    completed: 'bg-green-500/15 text-green-400 border border-green-500/20',
    dropped:   'bg-red-500/15 text-red-400 border border-red-500/20',
    pending:   'bg-amber-500/15 text-amber-400 border border-amber-500/20',
  }
  const key = (status || '').toLowerCase()
  return (
    <span className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase ${map[key] || 'bg-white/10 text-white/30'}`}>
      {status || 'Pending'}
    </span>
  )
}

export default function Users() {
  const [users, setUsers]     = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState('')
  const [search, setSearch]   = useState('')
  const [filter, setFilter]   = useState('All')
  const [sort, setSort]       = useState({ key: 'created_at', dir: 'desc' })

  const fetchUsers = useCallback(async () => {
    setLoading(true); setError('')
    try {
      const token = localStorage.getItem('adminToken')
      // ✅ Correct endpoint — matches your authRoutes prefix /api/auth/admin/users
      const res = await fetch(`${API_URL}/api/admin/users`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      })
      if (!res.ok) throw new Error('Failed to fetch clients')
      const data = await res.json()
      setUsers(data.users || [])
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchUsers() }, [fetchUsers])

  const toggleSort = (key) => {
    setSort(s => s.key === key ? { key, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: 'asc' })
  }

  const SortIcon = ({ col }) => {
    if (sort.key !== col) return <ChevronUp size={10} className="text-white/15" />
    return sort.dir === 'asc'
      ? <ChevronUp size={10} className="text-orange-400" />
      : <ChevronDown size={10} className="text-orange-400" />
  }

  const filtered = users
    .filter(u => {
      if (filter === 'All') return true
      const s = (u.status || u.payment_status || '').toLowerCase()
      return s === filter.toLowerCase()
    })
    .filter(u => {
      const q = search.toLowerCase()
      return (
        (u.name          || '').toLowerCase().includes(q) ||
        (u.email         || '').toLowerCase().includes(q) ||
        (u.phone         || '').toLowerCase().includes(q) ||
        (u.business_name || '').toLowerCase().includes(q) ||
        (u.services      || '').toLowerCase().includes(q) ||
        (u.address       || '').toLowerCase().includes(q)
      )
    })
    .sort((a, b) => {
      const av = a[sort.key] ?? ''
      const bv = b[sort.key] ?? ''
      if (av < bv) return sort.dir === 'asc' ? -1 : 1
      if (av > bv) return sort.dir === 'asc' ? 1 : -1
      return 0
    })

  const total     = users.length
  const completed = users.filter(u => (u.status || u.payment_status || '').toLowerCase() === 'completed').length
  const pending   = users.filter(u => (u.status || u.payment_status || '').toLowerCase() === 'pending').length
  const withBiz   = users.filter(u => u.business_name).length

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  if (error) return (
    <div className="flex flex-col items-center justify-center h-64 gap-4 text-center px-4">
      <AlertTriangle className="text-orange-500" size={32} />
      <p className="text-white/40 text-sm font-bold">Could not load clients</p>
      <p className="text-white/20 text-xs font-mono">{error}</p>
      <button onClick={fetchUsers}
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
          <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">Clients</h1>
          <p className="text-white/30 text-[10px] sm:text-xs font-semibold uppercase tracking-widest mt-1">
            {filtered.length} of {total} clients
          </p>
        </div>
        <button onClick={fetchUsers}
          className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 bg-[#1e2530] hover:bg-[#252d3a] border border-white/10 text-white/50 hover:text-white rounded-xl text-[10px] sm:text-xs font-bold uppercase transition-all">
          <RefreshCw size={12} /> Refresh
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Total Clients', value: total,     color: '#EA580C' },
          { label: 'Paid',          value: completed,  color: '#22c55e' },
          { label: 'Pending',       value: pending,    color: '#f59e0b' },
          { label: 'With Business', value: withBiz,    color: '#3b82f6' },
        ].map(s => (
          <div key={s.label} className="bg-[#1e2530] border border-white/10 rounded-2xl p-3 sm:p-5">
            <p className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest mb-1" style={{ color: s.color }}>{s.label}</p>
            <p className="text-white text-xl sm:text-2xl font-black">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Filters + Search */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          {['All', 'Completed', 'Pending', 'Dropped'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[10px] sm:text-[11px] font-black uppercase tracking-wider transition-all ${
                filter === f
                  ? 'bg-orange-500 text-white'
                  : 'bg-[#1e2530] border border-white/10 text-white/40 hover:text-white'
              }`}>
              {f}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 bg-[#1e2530] border border-white/10 rounded-xl px-3 py-2 w-full sm:w-auto sm:min-w-[220px] sm:ml-auto">
          <Search size={13} className="text-white/30 shrink-0" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search name, email, business…"
            className="bg-transparent text-white text-xs font-semibold outline-none placeholder:text-white/20 w-full"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-[#1e2530] border border-white/10 rounded-2xl overflow-hidden">
        <div className="px-4 sm:px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <p className="text-white font-bold text-xs sm:text-sm uppercase tracking-wider">All Clients</p>
          <span className="text-white/30 text-xs">{filtered.length} records</span>
        </div>

        {/* Mobile Cards */}
        <div className="block sm:hidden divide-y divide-white/5">
          {filtered.length === 0 ? (
            <div className="py-16 text-center text-white/20 text-xs font-bold uppercase tracking-widest">No clients found</div>
          ) : filtered.map((u) => (
            <div key={u.user_id} className="p-4 space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  {u.logo_url ? (
                    <img src={u.logo_url} alt="" className="w-8 h-8 rounded-lg object-cover border border-white/10 shrink-0" />
                  ) : (
                    <div className="w-8 h-8 rounded-lg bg-orange-500/20 flex items-center justify-center text-orange-400 text-xs font-black shrink-0">
                      {(u.name || u.business_name || '?')[0].toUpperCase()}
                    </div>
                  )}
                  <div>
                    <p className="text-white font-bold text-sm">{u.name || '—'}</p>
                    <p className="text-white/40 text-xs">{u.email || '—'}</p>
                  </div>
                </div>
                <PaymentBadge status={u.status || u.payment_status} />
              </div>

              {u.phone && <p className="text-white/50 text-xs">{u.phone}</p>}

              {u.business_name && (
                <p className="flex items-center gap-1 text-orange-400 text-xs font-bold">
                  <Building2 size={11} /> {u.business_name}
                </p>
              )}
              {u.services && <p className="text-white/40 text-xs">{u.services}</p>}
              {u.address && (
                <p className="flex items-center gap-1 text-white/35 text-xs">
                  <MapPin size={11} className="shrink-0" /> {u.address}
                </p>
              )}

              {Number(u.attempts) > 0 && (
                <span className="inline-block bg-orange-500/10 text-orange-400 border border-orange-500/20 text-[9px] font-black px-2 py-0.5 rounded-full">
                  {u.attempts}x attempts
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
                  { key: 'user_id',        label: '#'        },
                  { key: 'name',           label: 'Name'     },
                  { key: 'email',          label: 'Email'    },
                  { key: 'phone',          label: 'Phone'    },
                  { key: 'business_name',  label: 'Business' },
                  { key: 'services',       label: 'Services' },
                  { key: 'address',        label: 'Address'  },
                  { key: 'payment_status', label: 'Payment'  },
                  { key: 'attempts',       label: 'Attempts' },
                  { key: 'created_at',     label: 'Date'     },
                ].map(col => (
                  <th key={col.key} onClick={() => toggleSort(col.key)}
                    className="text-left text-[10px] font-black text-white/25 uppercase tracking-widest py-3 px-4 cursor-pointer hover:text-white/50 transition-colors select-none whitespace-nowrap">
                    <span className="flex items-center gap-1">{col.label}<SortIcon col={col.key} /></span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={10} className="py-16 text-center text-white/20 text-xs font-bold uppercase tracking-widest">
                    No clients found
                  </td>
                </tr>
              ) : filtered.map((u, i) => (
                <tr key={u.user_id} className="hover:bg-white/[0.03] transition-colors">

                  <td className="py-3 px-4 text-white/30 text-xs">{i + 1}</td>

                  {/* Name + avatar */}
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      {u.logo_url ? (
                        <img src={u.logo_url} alt="" className="w-7 h-7 rounded-lg object-cover border border-white/10 shrink-0" />
                      ) : (
                        <div className="w-7 h-7 rounded-lg bg-orange-500/20 flex items-center justify-center text-orange-400 text-[10px] font-black shrink-0">
                          {(u.name || u.business_name || '?')[0].toUpperCase()}
                        </div>
                      )}
                      <span className="text-white font-semibold text-xs whitespace-nowrap">{u.name || '—'}</span>
                    </div>
                  </td>

                  <td className="py-3 px-4 text-white/50 text-xs max-w-[150px]">
                    <span className="block truncate">{u.email || '—'}</span>
                  </td>

                  <td className="py-3 px-4 text-white/50 text-xs whitespace-nowrap">{u.phone || '—'}</td>

                  {/* ✅ Business Name */}
                  <td className="py-3 px-4">
                    {u.business_name
                      ? <span className="text-orange-400 font-bold text-xs whitespace-nowrap">{u.business_name}</span>
                      : <span className="text-white/20 text-xs">—</span>
                    }
                  </td>

                  {/* ✅ Services */}
                  <td className="py-3 px-4 max-w-[130px]">
                    {u.services
                      ? <span className="block truncate text-white/50 text-xs" title={u.services}>{u.services}</span>
                      : <span className="text-white/20 text-xs">—</span>
                    }
                  </td>

                  {/* ✅ Address */}
                  <td className="py-3 px-4 max-w-[130px]">
                    {u.address
                      ? <span className="block truncate text-white/50 text-xs" title={u.address}>{u.address}</span>
                      : <span className="text-white/20 text-xs">—</span>
                    }
                  </td>

                  {/* Payment */}
                  <td className="py-3 px-4">
                    <PaymentBadge status={u.status || u.payment_status} />
                  </td>

                  {/* Attempts */}
                  <td className="py-3 px-4 text-center">
                    {Number(u.attempts) > 0 ? (
                      <span className="bg-orange-500/10 text-orange-400 border border-orange-500/20 text-[10px] font-black px-2.5 py-1 rounded-full">
                        {u.attempts}x
                      </span>
                    ) : (
                      <span className="text-white/20 text-xs">—</span>
                    )}
                  </td>

                  {/* Date */}
                  <td className="py-3 px-4 text-white/30 text-xs whitespace-nowrap">
                    {u.created_at
                      ? new Date(u.created_at).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: '2-digit' })
                      : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}