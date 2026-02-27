import { useEffect, useState } from 'react'
import { Search, RefreshCw, AlertTriangle, ChevronUp, ChevronDown } from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const Badge = ({ value }) => {
  const map = { Completed: 'bg-green-500/15 text-green-400', Pending: 'bg-yellow-500/15 text-yellow-400', Dropped: 'bg-red-500/15 text-red-400' }
  return <span className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase ${map[value] || 'bg-white/10 text-white/40'}`}>{value}</span>
}

export default function Enquiries() {
  const [rows, setRows] = useState([])
  const [filtered, setFiltered] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [payFilter, setPayFilter] = useState('All')
  const [formFilter, setFormFilter] = useState('All')
  const [sort, setSort] = useState({ key: 'id', dir: 'desc' })

  const fetchData = async () => {
    setLoading(true); setError('')
    try {
      const res = await fetch(`${API_URL}/api/admin/enquiries`)
      if (!res.ok) throw new Error('Failed to fetch')
      const json = await res.json()
      setRows(json.enquiries)
    } catch (e) { setError(e.message) }
    finally { setLoading(false) }
  }

  useEffect(() => { fetchData() }, [])

  useEffect(() => {
    let result = [...rows]
    if (search) {
      const q = search.toLowerCase()
      result = result.filter(r => r.name?.toLowerCase().includes(q) || r.phone?.includes(q) || r.plan?.toLowerCase().includes(q))
    }
    if (payFilter !== 'All') result = result.filter(r => r.payment_status === payFilter)
    if (formFilter !== 'All') result = result.filter(r => r.form_status === formFilter)
    result.sort((a, b) => {
      let av = a[sort.key], bv = b[sort.key]
      if (typeof av === 'string') av = av?.toLowerCase()
      if (typeof bv === 'string') bv = bv?.toLowerCase()
      if (av < bv) return sort.dir === 'asc' ? -1 : 1
      if (av > bv) return sort.dir === 'asc' ? 1 : -1
      return 0
    })
    setFiltered(result)
  }, [rows, search, payFilter, formFilter, sort])

  const toggleSort = (key) => setSort(s => s.key === key ? { key, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: 'asc' })
  const SortIcon = ({ k }) => sort.key === k
    ? (sort.dir === 'asc' ? <ChevronUp size={10} className="text-orange-500" /> : <ChevronDown size={10} className="text-orange-500" />)
    : <ChevronDown size={10} className="text-white/20" />

  const cols = [
    { key: 'id', label: '#' }, { key: 'name', label: 'Name' }, { key: 'phone', label: 'Phone' },
    { key: 'plan', label: 'Plan' }, { key: 'form_status', label: 'Form' },
    { key: 'payment_status', label: 'Payment' }, { key: 'payment_id', label: 'Payment ID' }, { key: 'created_at', label: 'Date' },
  ]

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Header */}
      <div className="flex items-start sm:items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-black uppercase tracking-tight text-white">Enquiries</h1>
          <p className="text-white/25 text-[10px] font-bold uppercase tracking-widest mt-0.5">{filtered.length} of {rows.length} records</p>
        </div>
        <button onClick={fetchData} className="flex items-center gap-2 px-3 py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white/50 hover:text-white rounded-xl text-[10px] font-black uppercase transition-all shrink-0">
          <RefreshCw size={12} /> Refresh
        </button>
      </div>

      {/* Filters */}
      <div className="bg-[#0d1219] border border-white/5 rounded-2xl p-3 sm:p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
        <div className="relative flex-1">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/25" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name, phone, plan..."
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-white text-xs font-bold placeholder:text-white/20 outline-none focus:border-orange-500/40 transition-all" />
        </div>
        <div className="flex gap-2">
          <select value={payFilter} onChange={e => setPayFilter(e.target.value)} className="flex-1 sm:flex-none bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-xs font-bold outline-none">
            {['All', 'Pending', 'Completed', 'Dropped'].map(v => <option key={v} value={v} className="bg-[#0d1219]">{v === 'All' ? 'All Payments' : v}</option>)}
          </select>
          <select value={formFilter} onChange={e => setFormFilter(e.target.value)} className="flex-1 sm:flex-none bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-xs font-bold outline-none">
            {['All', 'Pending', 'Completed'].map(v => <option key={v} value={v} className="bg-[#0d1219]">{v === 'All' ? 'All Forms' : v}</option>)}
          </select>
        </div>
      </div>

      {/* Table / Cards */}
      <div className="bg-[#0d1219] border border-white/5 rounded-2xl overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-48">
            <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center h-48 gap-3 px-4 text-center">
            <AlertTriangle className="text-orange-500" size={28} />
            <p className="text-white/30 text-sm font-bold">Failed to load — is server running?</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex items-center justify-center h-48">
            <p className="text-white/25 text-sm font-bold">No enquiries found</p>
          </div>
        ) : (
          <>
            {/* Mobile Card View */}
            <div className="block sm:hidden divide-y divide-white/[0.03]">
              {filtered.map(e => (
                <div key={e.id} className="p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-white font-bold text-sm">{e.name || '—'}</span>
                    <span className="text-white/25 text-[10px]">
                      {new Date(e.created_at).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: '2-digit' })}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="text-white/50 text-xs">{e.phone || '—'}</span>
                    <span className="text-orange-400 text-xs font-bold">{e.plan || '—'}</span>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge value={e.form_status} />
                    <Badge value={e.payment_status} />
                  </div>
                  {e.payment_id && (
                    <p className="text-white/25 text-[10px] font-mono truncate">{e.payment_id.slice(0, 20)}...</p>
                  )}
                </div>
              ))}
            </div>

            {/* Desktop Table View */}
            <div className="hidden sm:block overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-white/5">
                  <tr>
                    {cols.map(c => (
                      <th key={c.key} onClick={() => toggleSort(c.key)} className="text-left text-[9px] font-black text-white/25 uppercase tracking-widest px-4 py-3 cursor-pointer hover:text-white/50 whitespace-nowrap">
                        <div className="flex items-center gap-1">{c.label}<SortIcon k={c.key} /></div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.03]">
                  {filtered.map(e => (
                    <tr key={e.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="px-4 py-3.5 text-white/20 text-[10px]">{e.id}</td>
                      <td className="px-4 py-3.5 text-white font-bold text-xs whitespace-nowrap">{e.name || '—'}</td>
                      <td className="px-4 py-3.5 text-white/50 text-xs whitespace-nowrap">{e.phone || '—'}</td>
                      <td className="px-4 py-3.5 text-orange-400 text-xs font-bold whitespace-nowrap">{e.plan || '—'}</td>
                      <td className="px-4 py-3.5"><Badge value={e.form_status} /></td>
                      <td className="px-4 py-3.5"><Badge value={e.payment_status} /></td>
                      <td className="px-4 py-3.5 text-white/25 text-[10px] whitespace-nowrap">{e.payment_id ? e.payment_id.slice(0, 14) + '...' : '—'}</td>
                      <td className="px-4 py-3.5 text-white/25 text-[10px] whitespace-nowrap">{new Date(e.created_at).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: '2-digit' })}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  )
}