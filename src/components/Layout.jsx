// import { useState } from 'react'
// import { Link, useLocation } from 'react-router-dom'
// import { LayoutDashboard, ClipboardList, Package, CreditCard, LogOut, Menu, X, Zap, Users } from 'lucide-react'

// const nav = [
//   { path: '/',          label: 'Dashboard', icon: LayoutDashboard },
//   { path: '/enquiries', label: 'Enquiries', icon: ClipboardList },
//   { path: '/bookings',  label: 'Bookings',  icon: CreditCard },
//   { path: '/products',  label: 'Products',  icon: Package },
//   { path: '/users',     label: 'Clients',   icon: Users },
// ]

// export default function Layout({ children, onLogout }) {
//   const { pathname } = useLocation()
//   const [open, setOpen] = useState(false)

//   return (
//     <div className="flex min-h-screen bg-[#080c14]">

//       {/* ── Desktop Sidebar ── */}
//       <aside className="hidden md:flex w-[240px] min-w-[240px] shrink-0 flex-col bg-[#0d1219] border-r border-white/5 sticky top-0 h-screen">
//         {/* Logo */}
//         <div className="h-16 flex items-center px-6 border-b border-white/5">
//           <div className="flex items-center gap-2">
//             <div className="w-7 h-7 bg-orange-500 rounded-lg flex items-center justify-center">
//               <Zap size={14} color="white" />
//             </div>
//             <div>
//               <p className="text-white font-black text-[11px] uppercase tracking-widest leading-none">OMS</p>
//               <p className="text-orange-500 text-[8px] font-bold uppercase tracking-widest">Admin Panel</p>
//             </div>
//           </div>
//         </div>

//         {/* Nav */}
//         <nav className="p-4 flex-1">
//           {nav.map(({ path, label, icon: Icon }) => (
//             <Link key={path} to={path}
//               className={`flex items-center gap-3 px-4 py-3 rounded-xl mb-1 text-[13px] font-bold uppercase tracking-wide whitespace-nowrap transition-all duration-200 ${
//                 pathname === path
//                   ? 'bg-orange-500 text-white'
//                   : 'text-white/40 hover:text-white hover:bg-white/5'
//               }`}>
//               <Icon size={16} />
//               <span>{label}</span>
//             </Link>
//           ))}
//         </nav>

//         {/* Logout */}
//         <div className="p-4 border-t border-white/5">
//           <button onClick={onLogout}
//             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[13px] font-bold uppercase tracking-wide text-white/30 hover:text-red-400 hover:bg-red-500/5 transition-all whitespace-nowrap">
//             <LogOut size={16} />
//             <span>Logout</span>
//           </button>
//         </div>
//       </aside>

//       {/* ── Mobile Drawer Overlay ── */}
//       {open && (
//         <div className="fixed inset-0 z-40 md:hidden" onClick={() => setOpen(false)}>
//           <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
//         </div>
//       )}

//       {/* ── Mobile Drawer ── */}
//       <aside className={`fixed top-0 left-0 bottom-0 z-50 w-[240px] bg-[#0d1219] border-r border-white/5 flex flex-col transform transition-transform duration-300 ease-in-out md:hidden ${
//         open ? 'translate-x-0' : '-translate-x-full'
//       }`}>
//         <div className="h-16 flex items-center px-6 border-b border-white/5">
//           <div className="flex items-center gap-2">
//             <div className="w-7 h-7 bg-orange-500 rounded-lg flex items-center justify-center">
//               <Zap size={14} color="white" />
//             </div>
//             <div>
//               <p className="text-white font-black text-[11px] uppercase tracking-widest leading-none">OMS</p>
//               <p className="text-orange-500 text-[8px] font-bold uppercase tracking-widest">Admin Panel</p>
//             </div>
//           </div>
//           <button onClick={() => setOpen(false)} className="ml-auto text-white/40 hover:text-white p-1">
//             <X size={18} />
//           </button>
//         </div>

//         <nav className="p-4 flex-1">
//           {nav.map(({ path, label, icon: Icon }) => (
//             <Link key={path} to={path} onClick={() => setOpen(false)}
//               className={`flex items-center gap-3 px-4 py-3 rounded-xl mb-1 text-[13px] font-bold uppercase tracking-wide whitespace-nowrap transition-all ${
//                 pathname === path
//                   ? 'bg-orange-500 text-white'
//                   : 'text-white/40 hover:text-white hover:bg-white/5'
//               }`}>
//               <Icon size={16} /><span>{label}</span>
//             </Link>
//           ))}
//         </nav>

//         <div className="p-4 border-t border-white/5">
//           <button onClick={onLogout}
//             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[13px] font-bold uppercase text-white/30 hover:text-red-400 hover:bg-red-500/5 transition-all">
//             <LogOut size={16} /><span>Logout</span>
//           </button>
//         </div>
//       </aside>

//       {/* ── Main Content ── */}
//       <div className="flex-1 flex flex-col min-w-0">
//         {/* Top Header */}
//         <header className="h-16 border-b border-white/5 flex items-center px-4 sm:px-6 gap-4 bg-[#080c14] sticky top-0 z-30">
//           {/* Hamburger — mobile only */}
//           <button
//             onClick={() => setOpen(true)}
//             className="md:hidden text-white/40 hover:text-white p-1 transition-colors"
//           >
//             <Menu size={22} />
//           </button>

//           {/* Mobile logo */}
//           <div className="flex items-center gap-2 md:hidden">
//             <div className="w-6 h-6 bg-orange-500 rounded-md flex items-center justify-center">
//               <Zap size={11} color="white" />
//             </div>
//             <span className="text-white font-black text-[11px] uppercase tracking-widest">OMS</span>
//           </div>

//           <div className="ml-auto flex items-center gap-3">
//             <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
//             <span className="text-white/30 text-[10px] font-bold uppercase tracking-widest hidden sm:block">Live</span>
//           </div>
//         </header>

//         <main className="flex-1 p-4 sm:p-6 overflow-y-auto">
//           {children}
//         </main>
//       </div>
//     </div>
//   )
// }

import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
// 1. Import your logo file
import logo from '../assets/logo_transparent.png' 
import { LayoutDashboard, ClipboardList, Package, CreditCard, LogOut, Menu, X, Users } from 'lucide-react'

const nav = [
  { path: '/',         label: 'Dashboard', icon: LayoutDashboard },
  { path: '/enquiries', label: 'Enquiries', icon: ClipboardList },
  { path: '/bookings',  label: 'Bookings',  icon: CreditCard },
  { path: '/products',  label: 'Products',  icon: Package },
  { path: '/users',     label: 'Clients',   icon: Users },
]

export default function Layout({ children, onLogout }) {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-[#080c14]">

      {/* ── Desktop Sidebar ── */}
      <aside className="hidden md:flex w-[240px] min-w-[240px] shrink-0 flex-col bg-[#0d1219] border-r border-white/5 sticky top-0 h-screen">
        {/* Logo Section Updated */}
        <div className="h-16 flex items-center px-6 border-b border-white/5">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Logo" className="w-8 h-8 object-contain" />
            <div>
              <p className="text-white font-black text-[11px] uppercase tracking-widest leading-none">OMS</p>
              <p className="text-orange-500 text-[8px] font-bold uppercase tracking-widest">Admin Panel</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="p-4 flex-1">
          {nav.map(({ path, label, icon: Icon }) => (
            <Link key={path} to={path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl mb-1 text-[13px] font-bold uppercase tracking-wide whitespace-nowrap transition-all duration-200 ${
                pathname === path
                  ? 'bg-orange-500 text-white'
                  : 'text-white/40 hover:text-white hover:bg-white/5'
              }`}>
              <Icon size={16} />
              <span>{label}</span>
            </Link>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-white/5">
          <button onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[13px] font-bold uppercase tracking-wide text-white/30 hover:text-red-400 hover:bg-red-500/5 transition-all whitespace-nowrap">
            <LogOut size={16} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* ── Mobile Drawer Overlay ── */}
      {open && (
        <div className="fixed inset-0 z-40 md:hidden" onClick={() => setOpen(false)}>
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
        </div>
      )}

      {/* ── Mobile Drawer ── */}
      <aside className={`fixed top-0 left-0 bottom-0 z-50 w-[240px] bg-[#0d1219] border-r border-white/5 flex flex-col transform transition-transform duration-300 ease-in-out md:hidden ${
        open ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="h-16 flex items-center px-6 border-b border-white/5">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Logo" className="w-8 h-8 object-contain" />
            <div>
              <p className="text-white font-black text-[11px] uppercase tracking-widest leading-none">OMS</p>
              <p className="text-orange-500 text-[8px] font-bold uppercase tracking-widest">Admin Panel</p>
            </div>
          </div>
          <button onClick={() => setOpen(false)} className="ml-auto text-white/40 hover:text-white p-1">
            <X size={18} />
          </button>
        </div>

        <nav className="p-4 flex-1">
          {nav.map(({ path, label, icon: Icon }) => (
            <Link key={path} to={path} onClick={() => setOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl mb-1 text-[13px] font-bold uppercase tracking-wide whitespace-nowrap transition-all ${
                pathname === path
                  ? 'bg-orange-500 text-white'
                  : 'text-white/40 hover:text-white hover:bg-white/5'
              }`}>
              <Icon size={16} /><span>{label}</span>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5">
          <button onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[13px] font-bold uppercase text-white/30 hover:text-red-400 hover:bg-red-500/5 transition-all">
            <LogOut size={16} /><span>Logout</span>
          </button>
        </div>
      </aside>

      {/* ── Main Content ── */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-16 border-b border-white/5 flex items-center px-4 sm:px-6 gap-4 bg-[#080c14] sticky top-0 z-30">
          <button
            onClick={() => setOpen(true)}
            className="md:hidden text-white/40 hover:text-white p-1 transition-colors"
          >
            <Menu size={22} />
          </button>

          {/* Mobile Header Logo Updated */}
          <div className="flex items-center gap-2 md:hidden">
            <img src={logo} alt="Logo" className="w-6 h-6 object-contain" />
            <span className="text-white font-black text-[11px] uppercase tracking-widest">OMS</span>
          </div>

          <div className="ml-auto flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-white/30 text-[10px] font-bold uppercase tracking-widest hidden sm:block">Live</span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  )
}