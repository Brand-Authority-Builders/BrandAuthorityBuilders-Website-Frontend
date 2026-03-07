import Link from 'next/link'

function NavItem({ icon, label, active, onClick, collapsed }) {
  return (
    <button
      onClick={onClick}
      title={collapsed ? label : undefined}
      className={`w-full flex items-center gap-3 rounded-lg text-sm font-medium transition-colors
        ${collapsed ? 'justify-center px-2 py-2.5' : 'px-3 py-2.5'}
        ${active ? 'bg-[#FFF0F0] text-[#D34E4E]' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'}`}
    >
      {icon}
      {!collapsed && <span>{label}</span>}
    </button>
  )
}

export function Sidebar({ nav, activeSection, onNavClick, collapsed, onCollapse, onClose, open, credits, user, onLogout }) {
  const totalCredits = (credits?.emailCredits ?? credits?.balance ?? 0) + (credits?.phoneCredits ?? 0)

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 bg-white border-r border-gray-200 flex flex-col transition-all duration-200
        lg:static lg:h-screen lg:translate-x-0 lg:flex lg:shrink-0
        ${collapsed ? 'w-16' : 'w-60'}
        ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
    >
      {/* Logo */}
      <div className={`flex items-center h-16 border-b border-gray-100 shrink-0 ${collapsed ? 'justify-center px-2' : 'px-5'}`}>
        {!collapsed && (
          <Link href="/" className="flex items-center gap-2">
            <img src="/images/brand-logo.png" alt="BAB" className="h-9 w-auto object-contain" />
          </Link>
        )}
        {collapsed && (
          <Link href="/" title="Brand Authority Builders">
            <div className="w-8 h-8 rounded-lg bg-[#D34E4E] flex items-center justify-center text-white font-bold text-sm">B</div>
          </Link>
        )}
        <button
          onClick={onClose}
          className={`text-gray-400 hover:text-gray-700 lg:hidden ${collapsed ? '' : 'ml-auto'}`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-2 py-4 space-y-1">
        {!collapsed && (
          <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest px-3 mb-2">Menu</p>
        )}
        {nav.map((item) => (
          <NavItem
            key={item.id}
            icon={item.icon}
            label={item.label}
            active={activeSection === item.id}
            collapsed={collapsed}
            onClick={() => onNavClick(item.id)}
          />
        ))}
      </nav>

      {/* Credits summary */}
      <div className={`border-t border-gray-100 ${collapsed ? 'p-2' : 'p-4'}`}>
        {collapsed ? (
          <div className="flex flex-col items-center gap-0.5" title="Credits remaining">
            <span className="text-[10px] font-semibold text-gray-400">CR</span>
            <span className="text-sm font-bold text-[#D34E4E]">{totalCredits}</span>
          </div>
        ) : (
          <div className="bg-[#FFF0F0] rounded-xl p-4 space-y-2">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Credits</p>
            <p className="text-2xl font-bold text-[#D34E4E]">{totalCredits}</p>
            <div className="flex gap-3 text-xs text-gray-500">
              <span>✉ {credits?.emailCredits ?? credits?.balance ?? 0} email</span>
              <span>📞 {credits?.phoneCredits ?? 0} phone</span>
            </div>
          </div>
        )}
      </div>

      {/* User + logout + collapse toggle */}
      <div className={`border-t border-gray-100 flex items-center gap-3 ${collapsed ? 'flex-col p-2 py-3' : 'p-4'}`}>
        {!collapsed && (
          <>
            <div className="w-8 h-8 rounded-full bg-[#D34E4E] flex items-center justify-center text-white text-xs font-bold shrink-0">
              {user?.email?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-gray-700 truncate">{user?.email || 'User'}</p>
            </div>
          </>
        )}
        <button onClick={onLogout} title="Logout" className="text-gray-400 hover:text-[#D34E4E] shrink-0">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
        </button>
        <button
          onClick={onCollapse}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="hidden lg:flex text-gray-400 hover:text-gray-700 shrink-0"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {collapsed
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
            }
          </svg>
        </button>
      </div>
    </aside>
  )
}
