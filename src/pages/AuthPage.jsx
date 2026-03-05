import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Activity, Eye, EyeOff, Mail, Lock, User, ArrowRight, ChevronLeft, Zap } from 'lucide-react'

export default function AuthPage({ mode = 'login' }) {
    const [showPw, setShowPw] = useState(false)
    const [form, setForm] = useState({ name: '', email: '', password: '', role: 'verifier' })
    const isLogin = mode === 'login'

    const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

    const roles = [
        { value: 'verifier', label: 'Verifier', desc: 'Validate data tasks and earn reputation' },
        { value: 'owner', label: 'Project Owner', desc: 'Upload datasets and manage projects' },
        { value: 'auditor', label: 'Auditor', desc: 'Resolve conflicts and arbitrate disputes' },
    ]

    return (
        <div className="min-h-screen bg-dark-900 flex">
            {/* Left panel - decorative */}
            <div className="hidden lg:flex flex-1 relative overflow-hidden bg-gradient-to-br from-brand-950 via-dark-900 to-dark-900 p-10 flex-col justify-between">
                <div className="absolute inset-0 bg-hero-gradient pointer-events-none" />
                <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-brand-500/10 blur-[80px] rounded-full" />
                <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-accent-500/10 blur-[60px] rounded-full" />

                <Link to="/" className="flex items-center gap-2 relative z-10">
                    <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center shadow-glow-sm">
                        <Activity className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-bold text-white">DataVerify<span className="gradient-text"> Hub</span></span>
                </Link>

                <div className="relative z-10">
                    <h2 className="text-4xl font-black text-white leading-tight mb-4">
                        Data that&apos;s trusted<br />
                        starts <span className="gradient-text">here.</span>
                    </h2>
                    <p className="text-slate-400 leading-relaxed mb-8">
                        Join thousands of data professionals using hybrid AI + human validation to power world-class ML models.
                    </p>

                    <div className="space-y-3">
                        {[
                            { icon: Zap, text: 'AI reduces your validation workload by 60%' },
                            { icon: User, text: 'Reputation system rewards high-quality work' },
                            { icon: Lock, text: 'GDPR & CCPA compliant data handling' },
                        ].map(({ icon: Icon, text }) => (
                            <div key={text} className="flex items-center gap-3">
                                <div className="w-7 h-7 rounded-lg bg-brand-500/20 border border-brand-500/30 flex items-center justify-center flex-shrink-0">
                                    <Icon className="w-3.5 h-3.5 text-brand-400" />
                                </div>
                                <span className="text-slate-300 text-sm">{text}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="relative z-10 text-slate-600 text-xs">
                    © 2025 DataVerify Hub
                </div>
            </div>

            {/* Right panel - form */}
            <div className="flex-1 max-w-none lg:max-w-lg flex flex-col justify-center p-6 sm:p-10">
                <div className="w-full max-w-sm mx-auto">
                    {/* Mobile logo */}
                    <Link to="/" className="lg:hidden flex items-center gap-2 mb-8">
                        <div className="w-7 h-7 rounded-lg bg-brand-600 flex items-center justify-center">
                            <Activity className="w-3.5 h-3.5 text-white" />
                        </div>
                        <span className="font-bold text-white text-sm">DataVerify Hub</span>
                    </Link>

                    <Link to="/" className="hidden lg:flex items-center gap-1.5 text-slate-500 hover:text-slate-300 text-xs mb-8 transition-colors">
                        <ChevronLeft className="w-3.5 h-3.5" /> Back to home
                    </Link>

                    <div className="mb-8">
                        <h1 className="text-2xl font-black text-white mb-1">
                            {isLogin ? 'Welcome back' : 'Create account'}
                        </h1>
                        <p className="text-slate-400 text-sm">
                            {isLogin
                                ? 'Sign in to your DataVerify Hub account'
                                : 'Start validating data and earning rewards'}
                        </p>
                    </div>

                    <form className="space-y-4" onSubmit={e => e.preventDefault()}>
                        {!isLogin && (
                            <div>
                                <label className="label">Full Name</label>
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                    <input
                                        type="text"
                                        name="name"
                                        value={form.name}
                                        onChange={handleChange}
                                        placeholder="Usman Ali"
                                        className="input-field pl-10"
                                    />
                                </div>
                            </div>
                        )}

                        <div>
                            <label className="label">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                <input
                                    type="email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="you@company.com"
                                    className="input-field pl-10"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="label">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                <input
                                    type={showPw ? 'text' : 'password'}
                                    name="password"
                                    value={form.password}
                                    onChange={handleChange}
                                    placeholder={isLogin ? '••••••••' : 'Min. 8 characters'}
                                    className="input-field pl-10 pr-10"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPw(v => !v)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                                >
                                    {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>

                        {!isLogin && (
                            <div>
                                <label className="label">Your Role</label>
                                <div className="space-y-2">
                                    {roles.map(({ value, label, desc }) => (
                                        <label key={value} className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all duration-150 ${form.role === value ? 'border-brand-500 bg-brand-500/10' : 'border-white/10 bg-white/3 hover:border-white/20'}`}>
                                            <input
                                                type="radio"
                                                name="role"
                                                value={value}
                                                checked={form.role === value}
                                                onChange={handleChange}
                                                className="mt-0.5 accent-indigo-500"
                                            />
                                            <div>
                                                <p className="text-white text-sm font-semibold">{label}</p>
                                                <p className="text-slate-400 text-xs">{desc}</p>
                                            </div>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        )}

                        {isLogin && (
                            <div className="flex justify-end">
                                <a href="#" className="text-brand-400 hover:text-brand-300 text-xs transition-colors">Forgot password?</a>
                            </div>
                        )}

                        <Link to="/app/dashboard" className="btn-primary w-full justify-center py-3 text-base">
                            {isLogin ? 'Sign In' : 'Create Account'} <ArrowRight className="w-4 h-4" />
                        </Link>

                        <div className="relative my-4">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-white/5" />
                            </div>
                            <div className="relative flex justify-center">
                                <span className="px-3 bg-dark-900 text-slate-600 text-xs">or continue with</span>
                            </div>
                        </div>

                        <button type="button" className="btn-secondary w-full justify-center py-2.5">
                            <svg className="w-4 h-4" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                            </svg>
                            Google
                        </button>
                    </form>

                    <p className="text-center text-slate-500 text-sm mt-6">
                        {isLogin ? "Don't have an account? " : 'Already have an account? '}
                        <Link to={isLogin ? '/register' : '/login'} className="text-brand-400 hover:text-brand-300 font-semibold transition-colors">
                            {isLogin ? 'Sign Up' : 'Sign In'}
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    )
}
