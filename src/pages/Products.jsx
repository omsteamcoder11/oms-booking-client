import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, X, Check, Package, AlertTriangle, Zap, Briefcase, ShieldCheck, Star, Sparkles } from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const CATEGORIES = ['Static', 'Dynamic', 'Basic', 'Standard', 'Premium', 'Enterprise', 'Custom']

const emptyForm = { name: '', price: '', originalPrice: '', category: '', description: '', features: '' }

const iconMap = { 'Static': Zap, 'Dynamic': Briefcase, 'Premium': ShieldCheck, 'Enterprise': Star, 'Custom': Sparkles }

const categoryGradient = {
  'Static':     'from-blue-500/20 to-cyan-500/10 border-blue-500/20',
  'Dynamic':    'from-purple-500/20 to-violet-500/10 border-purple-500/20',
  'Basic':      'from-slate-500/20 to-gray-500/10 border-slate-500/20',
  'Standard':   'from-blue-500/20 to-indigo-500/10 border-blue-500/20',
  'Premium':    'from-orange-500/20 to-amber-500/10 border-orange-500/30',
  'Enterprise': 'from-emerald-500/20 to-teal-500/10 border-emerald-500/20',
  'Custom':     'from-pink-500/20 to-rose-500/10 border-pink-500/20',
}

const categoryBadge = {
  'Static':     'bg-blue-500/15 text-blue-400 border-blue-500/25',
  'Dynamic':    'bg-purple-500/15 text-purple-400 border-purple-500/25',
  'Basic':      'bg-slate-500/15 text-slate-400 border-slate-500/25',
  'Standard':   'bg-blue-500/15 text-blue-400 border-blue-500/25',
  'Premium':    'bg-orange-500/15 text-orange-400 border-orange-500/25',
  'Enterprise': 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
  'Custom':     'bg-pink-500/15 text-pink-400 border-pink-500/25',
}

const parseFeatures = (features) => {
  if (!features) return []
  if (Array.isArray(features)) return features.filter(Boolean)
  return features.split(',').map(f => f.trim()).filter(Boolean)
}

export default function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [editId, setEditId] = useState(null)
  const [deleteId, setDeleteId] = useState(null)
  const [saving, setSaving] = useState(false)

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const res = await fetch(`${API_URL}/api/admin/products`)
      if (!res.ok) throw new Error('Failed')
      setProducts(await res.json())
    } catch { setProducts([]) }
    finally { setLoading(false) }
  }

  useEffect(() => { fetchProducts() }, [])

  const openAdd = () => { setForm(emptyForm); setEditId(null); setShowModal(true) }
  const openEdit = (p) => {
    setForm({
      name: p.name || '',
      price: p.price || '',
      originalPrice: p.original_price || '',
      category: p.category || '',
      description: p.description || '',
      features: parseFeatures(p.features).join(', '),
    })
    setEditId(p.id)
    setShowModal(true)
  }
  const closeModal = () => { setShowModal(false); setForm(emptyForm); setEditId(null) }

  const handleSave = async () => {
    if (!form.name || !form.price || !form.category) return
    setSaving(true)
    try {
      const url = editId ? `${API_URL}/api/admin/products/${editId}` : `${API_URL}/api/admin/products`
      const method = editId ? 'PUT' : 'POST'
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name, price: form.price, original_price: form.originalPrice,
          category: form.category, description: form.description, features: form.features,
        })
      })
      if (!res.ok) throw new Error('Save failed')
      await fetchProducts()
      closeModal()
    } catch {
      if (editId) {
        setProducts(prev => prev.map(p => p.id === editId ? { ...p, ...form } : p))
      } else {
        setProducts(prev => [...prev, { id: Date.now(), ...form }])
      }
      closeModal()
    } finally { setSaving(false) }
  }

  const handleDelete = async (id) => {
    try {
      await fetch(`${API_URL}/api/admin/products/${id}`, { method: 'DELETE' })
      await fetchProducts()
    } catch { setProducts(prev => prev.filter(p => p.id !== id)) }
    setDeleteId(null)
  }

  return (
    <div className="space-y-6 sm:space-y-8">

      {/* Header */}
      <div className="flex items-start sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">Products</h1>
          <p className="text-white/30 text-[10px] sm:text-xs font-semibold uppercase tracking-widest mt-1">Manage your plans & pricing</p>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-xs font-black uppercase transition-all shadow-lg shadow-orange-500/30 hover:scale-105 shrink-0">
          <Plus size={14} /> <span className="hidden xs:inline">Add Product</span><span className="xs:hidden">Add</span>
        </button>
      </div>

      {/* Products Grid */}
      {loading ? (
        <div className="flex items-center justify-center h-48">
          <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : products.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 gap-4 bg-[#1e2530] border border-white/10 rounded-2xl">
          <Package size={40} className="text-white/20" />
          <p className="text-white/30 font-bold">No products yet</p>
          <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/30 text-orange-400 rounded-xl text-xs font-black uppercase">
            <Plus size={12} /> Add your first product
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {products.map((p) => {
            const Icon = iconMap[p.category] || Zap
            const grad = categoryGradient[p.category] || 'from-white/5 to-white/2 border-white/10'
            const badge = categoryBadge[p.category] || 'bg-white/10 text-white/50 border-white/10'
            const features = parseFeatures(p.features)
            return (
              <div key={p.id} className={`relative group bg-gradient-to-br ${grad} border rounded-2xl p-5 sm:p-6 hover:scale-[1.02] transition-all duration-300`}>
                {/* Top row */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-orange-500/15 border border-orange-500/20 flex items-center justify-center">
                      <Icon size={16} className="text-orange-400" />
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase border ${badge}`}>{p.category}</span>
                  </div>
                  {/* Buttons — always visible on mobile, hover on desktop */}
                  <div className="flex gap-1 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                    <button onClick={() => openEdit(p)} className="p-1.5 bg-white/5 hover:bg-blue-500/20 text-white/40 hover:text-blue-400 rounded-lg transition-all"><Pencil size={13} /></button>
                    <button onClick={() => setDeleteId(p.id)} className="p-1.5 bg-white/5 hover:bg-red-500/20 text-white/40 hover:text-red-400 rounded-lg transition-all"><Trash2 size={13} /></button>
                  </div>
                </div>

                <h3 className="text-white font-black text-lg sm:text-xl uppercase tracking-tight mb-1">{p.name}</h3>

                {p.description && <p className="text-white/40 text-xs mb-4 leading-relaxed">{p.description}</p>}

                <div className="flex items-end gap-3 mb-4">
                  <p className="text-orange-400 font-black text-2xl sm:text-3xl tracking-tight">₹{Number(p.price).toLocaleString('en-IN')}</p>
                  {p.original_price && (
                    <div className="relative mb-1">
                      <p className="text-white/25 text-sm font-bold">₹{Number(p.original_price).toLocaleString('en-IN')}</p>
                      <div className="absolute inset-0 flex items-center"><div className="w-full h-[1.5px] bg-red-500/60 rotate-[-8deg]" /></div>
                    </div>
                  )}
                </div>

                {features.length > 0 && (
                  <div className="border-t border-white/5 pt-4 space-y-2">
                    {features.map((f, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0" />
                        <span className="text-white/50 text-xs">{f}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-end sm:items-center justify-center z-50 p-0 sm:p-4">
          <div className="bg-[#131920] border border-white/10 rounded-t-3xl sm:rounded-2xl w-full sm:max-w-lg shadow-2xl max-h-[92vh] overflow-y-auto">

            <div className="flex items-center justify-between p-5 sm:p-6 border-b border-white/5">
              <div>
                <h2 className="text-white font-black text-lg sm:text-xl uppercase tracking-tight">{editId ? 'Edit Product' : 'New Product'}</h2>
                <p className="text-white/30 text-[10px] font-bold uppercase tracking-widest mt-0.5">{editId ? 'Update plan details' : 'Add a new plan'}</p>
              </div>
              <button onClick={closeModal} className="p-2 hover:bg-white/10 rounded-xl text-white/40 hover:text-white transition-all"><X size={16} /></button>
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              <div>
                <label className="text-white/40 text-[10px] font-black uppercase tracking-widest block mb-2">Product Name *</label>
                <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  placeholder="e.g. Startup Pack"
                  className="w-full bg-[#1e2530] border border-white/10 rounded-xl px-4 py-3 text-white font-bold text-sm focus:outline-none focus:border-orange-500/60 placeholder-white/20 transition-colors" />
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="text-white/40 text-[10px] font-black uppercase tracking-widest block mb-2">Price (₹) *</label>
                  <input value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))}
                    type="number" placeholder="3000"
                    className="w-full bg-[#1e2530] border border-white/10 rounded-xl px-4 py-3 text-white font-bold text-sm focus:outline-none focus:border-orange-500/60 placeholder-white/20 transition-colors" />
                </div>
                <div>
                  <label className="text-white/40 text-[10px] font-black uppercase tracking-widest block mb-2">Original (₹)</label>
                  <input value={form.originalPrice} onChange={e => setForm(f => ({ ...f, originalPrice: e.target.value }))}
                    type="number" placeholder="6000"
                    className="w-full bg-[#1e2530] border border-white/10 rounded-xl px-4 py-3 text-white font-bold text-sm focus:outline-none focus:border-orange-500/60 placeholder-white/20 transition-colors" />
                </div>
              </div>

              <div>
                <label className="text-white/40 text-[10px] font-black uppercase tracking-widest block mb-2">Category *</label>
                <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                  className="w-full bg-[#1e2530] border border-white/10 rounded-xl px-4 py-3 text-white font-bold text-sm focus:outline-none focus:border-orange-500/60 transition-colors">
                  <option value="">Select category...</option>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div>
                <label className="text-white/40 text-[10px] font-black uppercase tracking-widest block mb-2">Description</label>
                <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                  placeholder="Perfect for small businesses..."
                  rows={2}
                  className="w-full bg-[#1e2530] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-orange-500/60 placeholder-white/20 resize-none transition-colors" />
              </div>

              <div>
                <label className="text-white/40 text-[10px] font-black uppercase tracking-widest block mb-2">
                  Features <span className="text-white/20 normal-case font-normal text-[9px]">(comma separated)</span>
                </label>
                <textarea value={form.features} onChange={e => setForm(f => ({ ...f, features: e.target.value }))}
                  placeholder="Mobile Responsive, Google Maps, 7-Day Delivery"
                  rows={3}
                  className="w-full bg-[#1e2530] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-orange-500/60 placeholder-white/20 resize-none transition-colors" />
                {form.features && (
                  <div className="mt-2 p-3 bg-white/3 rounded-xl border border-white/5">
                    <p className="text-white/20 text-[9px] font-black uppercase tracking-wider mb-2">Preview</p>
                    <div className="space-y-1">
                      {form.features.split(',').map((f, i) => f.trim() && (
                        <div key={i} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0" />
                          <span className="text-white/50 text-xs">{f.trim()}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-3 p-5 sm:p-6 border-t border-white/5">
              <button onClick={closeModal} className="flex-1 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white/50 hover:text-white rounded-xl text-xs font-black uppercase transition-all">Cancel</button>
              <button onClick={handleSave} disabled={!form.name || !form.price || !form.category || saving}
                className="flex-1 flex items-center justify-center gap-2 py-3 bg-orange-500 hover:bg-orange-600 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl text-xs font-black uppercase transition-all">
                {saving ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <><Check size={13} /> {editId ? 'Update' : 'Save'}</>}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirm */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-end sm:items-center justify-center z-50 p-0 sm:p-4">
          <div className="bg-[#131920] border border-white/10 rounded-t-3xl sm:rounded-2xl p-6 w-full sm:max-w-sm shadow-2xl text-center">
            <div className="w-14 h-14 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-red-500/20">
              <AlertTriangle className="text-red-400" size={24} />
            </div>
            <h2 className="text-white font-black text-lg mb-2">Delete Product?</h2>
            <p className="text-white/30 text-sm mb-6">This will remove the product from your website too.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteId(null)} className="flex-1 py-3 bg-white/5 border border-white/10 text-white/50 rounded-xl text-xs font-black uppercase hover:bg-white/10 transition-all">Cancel</button>
              <button onClick={() => handleDelete(deleteId)} className="flex-1 py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl text-xs font-black uppercase transition-all">Delete</button>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}