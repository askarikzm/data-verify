import { useState } from 'react'
import { Outlet, NavLink, useLocation, Link } from 'react-router-dom'
import {
    LayoutDashboard, FolderKanban, CheckSquare, Trophy, ShieldAlert,
    BarChart3, User, Menu, X, Bell, Search, Zap, ChevronRight,
    Settings, LogOut, HelpCircle, Activity
} from 'lucide-react'

const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', to: '/app/dashboard' },
    { icon: FolderKanban, label: 'Projects', to: '/app/projects' },
    { icon: CheckSquare, label: 'Tasks', to: '/app/tasks' },
    { icon: ShieldAlert, label: 'Audit Queue', to: '/app/audit' },
    { icon: Trophy, label: 'Leaderboard', to: '/app/leaderboard' },
    { icon: BarChart3, label: 'Analytics', to: '/app/analytics' },
]

const bottomNavItems = [
    { icon: User, label: 'Profile', to: '/app/profile' },
]

function Sidebar({ open, onClose }) {
    return (
        <>
            {/* Mobile overlay */}
            <div
                className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={onClose}
            />

            {/* Sidebar */}
            <aside className={`fixed top-0 left-0 z-50 h-full w-64 glass-panel border-r border-white/5 flex flex-col transition-transform duration-300 lg:translate-x-0 lg:static lg:z-auto ${open ? 'translate-x-0' : '-translate-x-full'}`}>
                {/* Logo */}
                <div className="flex items-center justify-between p-5 border-b border-white/5">
                    <Link to="/" className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center shadow-glow-sm">
                            <Activity className="w-4 h-4 text-white" />
                        </div>
                        <div>
                            <span className="font-bold text-sm text-white">DataVerify</span>
                            <span className="font-bold text-sm gradient-text"> Hub</span>
                        </div>
                    </Link>
                    <button onClick={onClose} className="lg:hidden btn-ghost p-1.5">
                        <X className="w-4 h-4" />
                    </button>
                </div>

                {/* AI Status pill */}
                <div className="mx-4 mt-4 px-3 py-2 rounded-lg bg-accent-500/10 border border-accent-500/20 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent-400 animate-pulse-slow" />
                    <span className="text-xs text-accent-400 font-semibold">AI Engine Active</span>
                    <Zap className="w-3 h-3 text-accent-400 ml-auto" />
                </div>

                {/* Nav */}
                <nav className="flex-1 p-3 mt-2 space-y-0.5 overflow-y-auto scrollbar-hidden">
                    {navItems.map(({ icon: Icon, label, to }) => (
                        <NavLink
                            key={to}
                            to={to}
                            onClick={onClose}
                            className={({ isActive }) => isActive ? 'nav-link-active' : 'nav-link'}
                        >
                            <Icon className="w-4 h-4 flex-shrink-0" />
                            <span className="flex-1">{label}</span>
                        </NavLink>
                    ))}
                </nav>

                {/* Bottom */}
                <div className="p-3 border-t border-white/5 space-y-0.5">
                    {bottomNavItems.map(({ icon: Icon, label, to }) => (
                        <NavLink
                            key={to}
                            to={to}
                            onClick={onClose}
                            className={({ isActive }) => isActive ? 'nav-link-active' : 'nav-link'}
                        >
                            <Icon className="w-4 h-4 flex-shrink-0" />
                            <span className="flex-1">{label}</span>
                        </NavLink>
                    ))}
                    <button className="nav-link w-full">
                        <Settings className="w-4 h-4 flex-shrink-0" />
                        <span className="flex-1">Settings</span>
                    </button>
                    <Link to="/login" className="nav-link w-full text-red-400/70 hover:text-red-300 hover:bg-red-500/10">
                        <LogOut className="w-4 h-4 flex-shrink-0" />
                        <span className="flex-1">Sign Out</span>
                    </Link>

                    {/* User chip */}
                    <div className="mt-2 pt-3 border-t border-white/5 flex items-center gap-2.5 px-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                            UA
                        </div>
                        <div className="min-w-0">
                            <p className="text-white text-xs font-semibold truncate">Usman Ali</p>
                            <p className="text-slate-500 text-[10px] truncate">@usman · Lv. 12</p>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    )
}

function TopBar({ onMenuClick }) {
    const [search, setSearch] = useState('')
    const [notifs] = useState(3)

    return (
        <header className="h-14 flex items-center gap-3 px-4 border-b border-white/5 bg-dark-900/80 backdrop-blur-sm sticky top-0 z-30">
            <button onClick={onMenuClick} className="lg:hidden btn-ghost p-2 -ml-1">
                <Menu className="w-5 h-5" />
            </button>

            {/* Search */}
            <div className="flex-1 max-w-md relative hidden sm:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="Search projects, tasks..."
                    className="input-field pl-9 py-2 text-sm h-9"
                />
            </div>

            <div className="flex-1 lg:hidden" />

            {/* Right side */}
            <div className="flex items-center gap-2">
                {/* Points pill */}
                <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20">
                    <Zap className="w-3 h-3 text-amber-400" />
                    <span className="text-amber-300 text-xs font-bold">2,450 pts</span>
                </div>

                <button className="relative btn-ghost p-2">
                    <Bell className="w-4 h-4" />
                    {notifs > 0 && (
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-brand-500" />
                    )}
                </button>

                <button className="btn-ghost p-2 sm:hidden">
                    <Search className="w-4 h-4" />
                </button>
            </div>
        </header>
    )
}

export default function Layout() {
    const [sidebarOpen, setSidebarOpen] = useState(false)

    return (
        <div className="flex h-screen overflow-hidden bg-dark-900">
            <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <TopBar onMenuClick={() => setSidebarOpen(true)} />
                <main className="flex-1 overflow-y-auto p-4 sm:p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}
