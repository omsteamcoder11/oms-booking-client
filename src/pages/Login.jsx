import { useState } from 'react'
import { Lock, Eye, EyeOff, Zap } from 'lucide-react'

export default function Login({ onLogin }) {
  const [pass, setPass] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handle = (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setTimeout(() => {
      const ok = onLogin(pass)
      if (!ok) setError('Invalid password')
      setLoading(false)
    }, 500)
  }

  return (
    <div className="min-h-screen bg-[#080c14] flex items-center justify-center px-4 py-8">
      <div className="relative w-full max-w-sm">
        <div className="absolute -inset-20 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative bg-[#0d1219] border border-white/10 rounded-3xl p-7 sm:p-10">
          <div className="w-12 h-12 sm:w-14 sm:h-14 bg-orange-500 rounded-2xl flex items-center justify-center mb-7 sm:mb-8 shadow-lg shadow-orange-500/30">
            <Zap size={22} className="text-white" />
          </div>
          <h1 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white mb-1">Admin Access</h1>
          <p className="text-white/30 text-xs font-bold uppercase tracking-widest mb-7 sm:mb-8">OMS Control Panel</p>
          <form onSubmit={handle} className="space-y-4">
            <div className="relative">
              <Lock size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
              <input
                type={show ? 'text' : 'password'}
                value={pass}
                onChange={e => { setPass(e.target.value); setError('') }}
                placeholder="Enter password"
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-12 py-3.5 text-white text-sm font-bold placeholder:text-white/20 outline-none focus:border-orange-500/50 transition-all"
              />
              <button type="button" onClick={() => setShow(!show)} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60">
                {show ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
            {error && <p className="text-red-400 text-xs font-bold uppercase tracking-wider text-center">✕ {error}</p>}
            <button
              type="submit"
              disabled={loading || !pass}
              className="w-full py-3.5 bg-orange-500 hover:bg-orange-400 disabled:opacity-40 text-white font-black uppercase text-xs tracking-widest rounded-xl transition-all shadow-lg shadow-orange-500/20 active:scale-95">
              {loading ? 'Verifying...' : 'Enter Panel'}
            </button>
          </form>
          <p className="text-white/15 text-[10px] font-bold uppercase tracking-widest text-center mt-6">Orange Mega Software © 2024</p>
        </div>
      </div>
    </div>
  )
}