import { Link } from 'react-router-dom'
import {
    Activity, CheckCircle, Zap, Users, Shield, Trophy,
    ArrowRight, Star, BarChart3, Brain, Lock, Globe,
    ChevronRight, Play, Cpu, Eye, Target, Award
} from 'lucide-react'

const features = [
    {
        icon: Brain,
        title: 'AI Pre-Annotation',
        desc: 'GPT-4 powered first-pass reduces human effort by 60%. AI flags uncertainty so humans focus where it matters.',
        color: 'from-violet-500/20 to-brand-500/20',
    },
    {
        icon: Users,
        title: 'Consensus Engine',
        desc: 'Weighted voting with reputation scores ensures accuracy. The "wisdom of crowds" done scientifically.',
        color: 'from-blue-500/20 to-cyan-500/20',
    },
    {
        icon: Shield,
        title: 'Conflict Arbitration',
        desc: 'High-reputation Auditors resolve deadlocks and the reputation system penalizes bad actors automatically.',
        color: 'from-emerald-500/20 to-teal-500/20',
    },
    {
        icon: Trophy,
        title: 'Gamified Engagement',
        desc: 'Streaks, badges, and reputation leveling create a self-sustaining contributor ecosystem.',
        color: 'from-amber-500/20 to-orange-500/20',
    },
    {
        icon: Lock,
        title: 'Enterprise Security',
        desc: 'JWT auth, RBAC, GDPR/CCPA compliance, and per-project data partitioning built in.',
        color: 'from-rose-500/20 to-pink-500/20',
    },
    {
        icon: BarChart3,
        title: 'Deep Analytics',
        desc: 'Real-time dashboards show throughput, accuracy trends, and disagreement heatmaps.',
        color: 'from-indigo-500/20 to-purple-500/20',
    },
]

const stats = [
    { value: '99.9%', label: 'Accuracy Rate' },
    { value: '60%', label: 'Time Saved' },
    { value: '10K+', label: 'Active Verifiers' },
    { value: '2M+', label: 'Items Validated' },
]

const steps = [
    { icon: Target, num: '01', title: 'Define Schema', desc: 'Project owners define validation rules and quality thresholds.' },
    { icon: Cpu, num: '02', title: 'AI Pre-Validates', desc: 'AI processes data, auto-validates high-confidence items, flags the rest.' },
    { icon: Eye, num: '03', title: 'Human Verification', desc: 'Contributors tackle flagged items with AI hints for speed and accuracy.' },
    { icon: Award, num: '04', title: 'Consensus & Export', desc: 'Weighted consensus is reached, conflicts arbitrated, clean data exported.' },
]

const testimonials = [
    { name: 'Sarah Chen', role: 'ML Engineer, Scale AI', text: 'DataVerify cut our labeling time in half. The AI hint system is genuinely brilliant.', avatar: 'SC', stars: 5 },
    { name: 'Marcus Thompson', role: 'Head of Data, Anthropic', text: 'The reputation engine catches bad actors before they contaminate training sets. Essential.', avatar: 'MT', stars: 5 },
    { name: 'Priya Sharma', role: 'Data Science Lead, Palantir', text: 'The multi-modal task interface handles our messy real-world datasets beautifully.', avatar: 'PS', stars: 5 },
]

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-dark-900 text-slate-100 overflow-x-hidden">
            {/* Navbar */}
            <nav className="fixed top-0 inset-x-0 z-50 border-b border-white/5 bg-dark-900/80 backdrop-blur-xl">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center shadow-glow-sm">
                            <Activity className="w-4 h-4 text-white" />
                        </div>
                        <span className="font-bold text-white">DataVerify<span className="gradient-text"> Hub</span></span>
                    </div>

                    <div className="hidden md:flex items-center gap-6 text-sm text-slate-400">
                        <a href="#features" className="hover:text-white transition-colors">Features</a>
                        <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
                        <a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a>
                    </div>

                    <div className="flex items-center gap-2">
                        <Link to="/login" className="btn-ghost text-xs sm:text-sm px-3 py-2">Sign In</Link>
                        <Link to="/register" className="btn-primary text-xs sm:text-sm px-3 py-2">
                            Get Started <ArrowRight className="w-3 h-3" />
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero */}
            <section className="relative pt-32 pb-24 px-4 sm:px-6 overflow-hidden">
                {/* Glow blobs */}
                <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-brand-600/10 blur-[120px] rounded-full pointer-events-none" />
                <div className="absolute top-40 right-0 w-72 h-72 bg-accent-500/8 blur-[100px] rounded-full pointer-events-none" />

                <div className="max-w-4xl mx-auto text-center relative">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-500/30 bg-brand-500/10 text-brand-300 text-xs font-semibold mb-6 animate-fade-in">
                        <Zap className="w-3 h-3" />
                        Powered by GPT-4 & Human Intelligence
                    </div>

                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight mb-6 animate-slide-up">
                        Data Quality That{' '}
                        <span className="gradient-text">Doesn&apos;t Compromise.</span>
                    </h1>

                    <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed animate-slide-up">
                        The hybrid intelligence platform combining AI precision with human intuition.
                        Achieve <strong className="text-white">99.9% accuracy</strong> on your training datasets — 60% faster.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-16">
                        <Link to="/register" className="btn-primary text-base px-7 py-3 w-full sm:w-auto">
                            Start Validating Free <ArrowRight className="w-4 h-4" />
                        </Link>
                        <Link to="/app/dashboard" className="btn-secondary text-base px-7 py-3 w-full sm:w-auto">
                            <Play className="w-4 h-4" /> View Demo
                        </Link>
                    </div>

                    {/* Stats strip */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {stats.map(({ value, label }) => (
                            <div key={label} className="card p-4 text-center animate-fade-in">
                                <div className="text-2xl sm:text-3xl font-black gradient-text">{value}</div>
                                <div className="text-xs text-slate-500 mt-1">{label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features */}
            <section id="features" className="py-20 px-4 sm:px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-14">
                        <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">Built for Scale. Engineered for Accuracy.</h2>
                        <p className="text-slate-400 max-w-xl mx-auto">Every feature is designed around one principle: clean data, at speed, with zero compromise.</p>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {features.map(({ icon: Icon, title, desc, color }) => (
                            <div key={title} className="card-hover p-6 group">
                                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                                    <Icon className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-white font-bold mb-2">{title}</h3>
                                <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section id="how-it-works" className="py-20 px-4 sm:px-6 bg-gradient-to-b from-transparent to-slate-900/30">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-14">
                        <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">How DataVerify Works</h2>
                        <p className="text-slate-400">From raw chaos to pristine training data in four intelligent steps.</p>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {steps.map(({ icon: Icon, num, title, desc }) => (
                            <div key={num} className="relative card p-5 text-center">
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-brand-600 text-white text-xs font-bold">
                                    {num}
                                </div>
                                <div className="w-12 h-12 rounded-2xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center mx-auto mt-2 mb-4">
                                    <Icon className="w-6 h-6 text-brand-400" />
                                </div>
                                <h3 className="text-white font-bold mb-1.5 text-sm">{title}</h3>
                                <p className="text-slate-400 text-xs leading-relaxed">{desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section id="testimonials" className="py-20 px-4 sm:px-6">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-14">
                        <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">Trusted by Data Teams</h2>
                        <p className="text-slate-400">The best in the industry insist on quality. So do we.</p>
                    </div>
                    <div className="grid sm:grid-cols-3 gap-5">
                        {testimonials.map(({ name, role, text, avatar, stars }) => (
                            <div key={name} className="card-hover p-6">
                                <div className="flex mb-3">
                                    {Array.from({ length: stars }).map((_, i) => (
                                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                                    ))}
                                </div>
                                <p className="text-slate-300 text-sm leading-relaxed mb-4">&ldquo;{text}&rdquo;</p>
                                <div className="flex items-center gap-2.5">
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center text-white text-xs font-bold">
                                        {avatar}
                                    </div>
                                    <div>
                                        <p className="text-white text-xs font-semibold">{name}</p>
                                        <p className="text-slate-500 text-xs">{role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 px-4 sm:px-6">
                <div className="max-w-3xl mx-auto text-center">
                    <div className="card p-10 relative overflow-hidden">
                        <div className="absolute inset-0 bg-glow-brand pointer-events-none" />
                        <h2 className="text-3xl sm:text-4xl font-black text-white mb-4 relative">
                            Ready to Validate at Scale?
                        </h2>
                        <p className="text-slate-400 mb-8 relative">
                            Join thousands of data teams who trust DataVerify Hub for mission-critical datasets.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 relative">
                            <Link to="/register" className="btn-primary text-base px-8 py-3 w-full sm:w-auto">
                                Start for Free <ArrowRight className="w-4 h-4" />
                            </Link>
                            <Link to="/login" className="btn-secondary text-base px-8 py-3 w-full sm:w-auto">
                                Sign In
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-white/5 py-8 px-4 sm:px-6">
                <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded bg-brand-600 flex items-center justify-center">
                            <Activity className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-slate-400 text-sm">DataVerify Hub</span>
                    </div>
                    <p className="text-slate-600 text-xs">© 2025 DataVerify Hub. All rights reserved.</p>
                    <div className="flex items-center gap-4 text-slate-500 text-xs">
                        <a href="#" className="hover:text-white transition-colors">Privacy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms</a>
                        <a href="#" className="hover:text-white transition-colors">Docs</a>
                    </div>
                </div>
            </footer>
        </div>
    )
}
