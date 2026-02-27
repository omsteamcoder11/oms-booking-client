import { useEffect, useState } from 'react'
import { TrendingUp, Users, CheckCircle, Clock, AlertTriangle, RefreshCw, ArrowUpRight } from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

function StatCard({ label, value, icon: Icon, color, sub }) {
  return (
    <div className="bg-[#1e2530] border border-white/10 rounded-2xl p-4 sm:p-6 flex items-start gap-3 sm:gap-4 hover:bg-[#252d3a] transition-all duration-200">
      <div className="p-2.5 sm:p-3 rounded-xl shrink-0" style={{ background: color + '22' }}>
        <Icon size={20} style={{ color }} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-1 truncate">{label}</p>
        <p className="text-white text-2xl sm:text-4xl font-black tracking-tight">{value}</p>
        {sub && <p className="text-white/30 text-[10px] sm:text-xs font-semibold mt-1">{sub}</p>}
      </div>
      <ArrowUpRight size={14} className="text-white/20 mt-1 shrink-0" />
    </div>
  )
}

export default function Dashboard() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchData = async () => {
    setLoading(true); setError('')
    try {
      const res = await fetch(`${API_URL}/api/admin/stats`)
      if (!res.ok) throw new Error('Failed to fetch')
      setData(await res.json())
    } catch (e) { setError(e.message) }
    finally { setLoading(false) }
  }

  useEffect(() => { fetchData() }, [])

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  if (error) return (
    <div className="flex flex-col items-center justify-center h-64 gap-4 px-4 text-center">
      <AlertTriangle className="text-orange-500" size={32} />
      <p className="text-white/40 text-sm font-bold">Could not load stats — is your server running?</p>
      <p className="text-white/20 text-xs">{error}</p>
      <button onClick={fetchData} className="flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/30 text-orange-500 rounded-xl text-xs font-black uppercase">
        <RefreshCw size={12} /> Retry
      </button>
    </div>
  )

  const { stats, recentEnquiries } = data

  const statusColor = (s) => {
    if (s === 'Completed') return 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
    if (s === 'Dropped') return 'bg-red-500/15 text-red-400 border border-red-500/20'
    return 'bg-amber-500/15 text-amber-400 border border-amber-500/20'
  }

  return (
    <div className="space-y-6 sm:space-y-8">

      {/* Header */}
      <div className="flex items-start sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">Dashboard</h1>
          <p className="text-white/30 text-[10px] sm:text-xs font-semibold uppercase tracking-widest mt-1">Overview & Analytics</p>
        </div>
        <button onClick={fetchData} className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 bg-[#1e2530] hover:bg-[#252d3a] border border-white/10 text-white/50 hover:text-white rounded-xl text-[10px] sm:text-xs font-bold uppercase transition-all shrink-0">
          <RefreshCw size={12} /> <span className="hidden sm:inline">Refresh</span>
        </button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <StatCard label="Total Enquiries" value={stats.total} icon={Users} color="#EA580C" />
        <StatCard label="Form Completed" value={stats.form_completed} icon={CheckCircle} color="#22c55e" sub={`${Math.round((stats.form_completed / stats.total) * 100) || 0}% rate`} />
        <StatCard label="Payments Done" value={stats.payment_completed} icon={TrendingUp} color="#3b82f6" />
        <StatCard label="Pending" value={stats.payment_pending} icon={Clock} color="#f59e0b" />
      </div>

      {/* Payment Status Summary */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        {[
          { label: 'Completed', value: stats.payment_completed, color: '#22c55e' },
          { label: 'Pending', value: stats.payment_pending, color: '#f59e0b' },
          { label: 'Dropped', value: stats.payment_dropped, color: '#ef4444' },
        ].map((s) => (
          <div key={s.label} className="bg-[#1e2530] border border-white/10 rounded-2xl p-3 sm:p-5 text-center">
            <div className="text-xl sm:text-2xl font-black text-white mb-1">{s.value}</div>
            <div className="text-[9px] sm:text-xs font-bold uppercase tracking-wider" style={{ color: s.color }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Recent Enquiries */}
      <div className="bg-[#1e2530] border border-white/10 rounded-2xl overflow-hidden">
        <div className="px-4 sm:px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <p className="text-white font-bold text-xs sm:text-sm uppercase tracking-wider">Recent Enquiries</p>
          <span className="text-white/30 text-xs">{recentEnquiries?.length} records</span>
        </div>

        {/* Mobile Cards View */}
        <div className="block sm:hidden divide-y divide-white/5">
          {recentEnquiries?.map(e => (
            <div key={e.id} className="p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-white font-bold text-sm">{e.name}</span>
                <span className="text-white/30 text-[10px]">{new Date(e.created_at).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}</span>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-white/50 text-xs">{e.phone}</span>
                <span className="text-orange-400 text-xs font-bold">{e.plan}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase border ${statusColor(e.form_status)}`}>{e.form_status}</span>
                <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase border ${statusColor(e.payment_status)}`}>{e.payment_status}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Table View */}
        <div className="hidden sm:block overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5">
                {['#', 'Name', 'Phone', 'Plan', 'Form', 'Payment', 'Date'].map(h => (
                  <th key={h} className="text-left text-[10px] font-black text-white/25 uppercase tracking-widest py-3 px-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {recentEnquiries?.map(e => (
                <tr key={e.id} className="hover:bg-white/[0.03] transition-colors">
                  <td className="py-3 px-4 text-white/30 text-xs">{e.id}</td>
                  <td className="py-3 px-4 text-white font-semibold text-xs">{e.name}</td>
                  <td className="py-3 px-4 text-white/50 text-xs">{e.phone}</td>
                  <td className="py-3 px-4 text-orange-400 text-xs font-bold">{e.plan}</td>
                  <td className="py-3 px-4"><span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase border ${statusColor(e.form_status)}`}>{e.form_status}</span></td>
                  <td className="py-3 px-4"><span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase border ${statusColor(e.payment_status)}`}>{e.payment_status}</span></td>
                  <td className="py-3 px-4 text-white/30 text-xs">{new Date(e.created_at).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  )
}