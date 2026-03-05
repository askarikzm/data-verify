import { Link } from 'react-router-dom'
import {
    CheckCircle, Clock, AlertTriangle, TrendingUp, Zap,
    ArrowRight, Eye, MoreHorizontal, Target, Activity,
    Brain, ChevronUp, ChevronDown, Users, Star
} from 'lucide-react'

const recentTasks = [
    { id: 1, title: 'Sentiment Analysis – Product Reviews', type: 'Text', status: 'completed', time: '2m ago', confidence: 97 },
    { id: 2, title: 'Medical Image Classification', type: 'Image', status: 'pending', time: '5m ago', confidence: 72 },
    { id: 3, title: 'Financial Outlier Detection', type: 'Numeric', status: 'conflict', time: '12m ago', confidence: 84 },
    { id: 4, title: 'Named Entity Recognition – Legal', type: 'Text', status: 'completed', time: '18m ago', confidence: 95 },
    { id: 5, title: 'Customer Churn Prediction Labels', type: 'Numeric', status: 'pending', time: '24m ago', confidence: 68 },
]

const activityData = [65, 72, 58, 80, 91, 74, 88, 95, 71, 84, 92, 78]

function MiniChart({ data }) {
    const max = Math.max(...data)
    const min = Math.min(...data)
    const normalize = v => ((v - min) / (max - min)) * 40
    const points = data.map((v, i) => `${i * (100 / (data.length - 1))},${50 - normalize(v)}`).join(' ')
    return (
        <svg viewBox="0 0 100 50" className="w-full h-12" preserveAspectRatio="none">
            <polyline
                points={points}
                fill="none"
                stroke="url(#lineGrad)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <defs>
                <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="100%" stopColor="#34d399" />
                </linearGradient>
            </defs>
        </svg>
    )
}

const statusConfig = {
    completed: { label: 'Validated', cls: 'badge-green', icon: CheckCircle },
    pending: { label: 'In Review', cls: 'badge-yellow', icon: Clock },
    conflict: { label: 'Conflict', cls: 'badge-red', icon: AlertTriangle },
}

const typeConfig = {
    Text: 'badge-brand',
    Image: 'bg-purple-500/20 text-purple-300',
    Numeric: 'bg-cyan-500/20 text-cyan-300',
}

export default function Dashboard() {
    const stats = [
        { label: 'Tasks Completed', value: '1,247', delta: '+12%', up: true, icon: CheckCircle, color: 'text-emerald-400' },
        { label: 'Active Projects', value: '8', delta: '+2', up: true, icon: Target, color: 'text-brand-400' },
        { label: 'Accuracy Rate', value: '97.4%', delta: '+0.8%', up: true, icon: TrendingUp, color: 'text-amber-400' },
        { label: 'Pending Conflicts', value: '3', delta: '-2', up: false, icon: AlertTriangle, color: 'text-rose-400' },
    ]

    return (
        <div className="space-y-6 max-w-7xl mx-auto animate-fade-in">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-black text-white">Good morning, Usman 👋</h1>
                    <p className="text-slate-400 text-sm mt-0.5">You have <span className="text-brand-300 font-semibold">14 tasks</span> waiting and <span className="text-amber-300 font-semibold">3 conflicts</span> to audit.</p>
                </div>
                <Link to="/app/tasks" className="btn-primary self-start sm:self-auto">
                    Start Validating <ArrowRight className="w-4 h-4" />
                </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map(({ label, value, delta, up, icon: Icon, color }) => (
                    <div key={label} className="stat-card">
                        <div className="flex items-center justify-between">
                            <span className="text-slate-500 text-xs font-medium">{label}</span>
                            <Icon className={`w-4 h-4 ${color}`} />
                        </div>
                        <div className="text-2xl font-black text-white">{value}</div>
                        <div className={`flex items-center gap-1 text-xs font-semibold ${up ? 'text-emerald-400' : 'text-rose-400'}`}>
                            {up ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                            {delta} this week
                        </div>
                    </div>
                ))}
            </div>

            {/* Main content grid */}
            <div className="grid lg:grid-cols-3 gap-5">
                {/* Activity chart */}
                <div className="lg:col-span-2 card p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h2 className="section-title text-base">Validation Activity</h2>
                            <p className="section-subtitle text-xs">Tasks completed in the last 12 hours</p>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-400/10 px-2.5 py-1 rounded-full">
                            <Activity className="w-3 h-3" /> Live
                        </div>
                    </div>
                    <MiniChart data={activityData} />
                    <div className="flex justify-between mt-2 text-xs text-slate-600">
                        {['12h', '10h', '8h', '6h', '4h', '3h', '2h', '1h', '45m', '30m', '15m', 'Now'].map(t => (
                            <span key={t}>{t}</span>
                        ))}
                    </div>
                </div>

                {/* AI Status */}
                <div className="card p-5 flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                        <h2 className="section-title text-base">AI Engine</h2>
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-slow" />
                    </div>

                    <div className="space-y-3">
                        {[
                            { label: 'Auto-Validated', value: '68%', color: 'bg-emerald-400' },
                            { label: 'Sent to Humans', value: '27%', color: 'bg-brand-400' },
                            { label: 'Low Confidence', value: '5%', color: 'bg-amber-400' },
                        ].map(({ label, value, color }) => (
                            <div key={label}>
                                <div className="flex justify-between text-xs mb-1">
                                    <span className="text-slate-400">{label}</span>
                                    <span className="text-white font-semibold">{value}</span>
                                </div>
                                <div className="progress-bar">
                                    <div className={`h-full rounded-full ${color} transition-all duration-700`} style={{ width: value }} />
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-auto pt-3 border-t border-white/5">
                        <p className="text-xs text-slate-500 mb-1">Average Confidence Score</p>
                        <div className="flex items-baseline gap-1">
                            <span className="text-3xl font-black gradient-text">94.2</span>
                            <span className="text-slate-400 text-sm">/ 100</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Tasks */}
            <div className="card p-5">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="section-title text-base">Recent Tasks</h2>
                    <Link to="/app/tasks" className="text-brand-400 hover:text-brand-300 text-xs font-semibold flex items-center gap-1 transition-colors">
                        View All <ArrowRight className="w-3 h-3" />
                    </Link>
                </div>

                <div className="overflow-x-auto -mx-1">
                    <table className="w-full text-sm min-w-[500px]">
                        <thead>
                            <tr className="text-left border-b border-white/5">
                                {['Task', 'Type', 'Status', 'AI Confidence', 'Time'].map(h => (
                                    <th key={h} className="pb-2.5 px-1 text-slate-500 text-xs font-semibold uppercase tracking-wider">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {recentTasks.map(task => {
                                const { label, cls, icon: StatusIcon } = statusConfig[task.status]
                                return (
                                    <tr key={task.id} className="border-b border-white/3 hover:bg-white/2 transition-colors">
                                        <td className="py-3 px-1">
                                            <span className="text-slate-200 font-medium text-xs line-clamp-1">{task.title}</span>
                                        </td>
                                        <td className="py-3 px-1">
                                            <span className={`badge text-[10px] ${typeConfig[task.type]}`}>{task.type}</span>
                                        </td>
                                        <td className="py-3 px-1">
                                            <span className={`badge text-[10px] ${cls}`}>
                                                <StatusIcon className="w-2.5 h-2.5" />
                                                {label}
                                            </span>
                                        </td>
                                        <td className="py-3 px-1">
                                            <div className="flex items-center gap-2">
                                                <div className="progress-bar flex-1 max-w-[60px]">
                                                    <div
                                                        className="progress-fill"
                                                        style={{ width: `${task.confidence}%`, background: task.confidence > 90 ? 'linear-gradient(to right,#059669,#34d399)' : task.confidence > 75 ? undefined : 'linear-gradient(to right,#d97706,#f59e0b)' }}
                                                    />
                                                </div>
                                                <span className="text-xs text-slate-400">{task.confidence}%</span>
                                            </div>
                                        </td>
                                        <td className="py-3 px-1 text-slate-500 text-xs">{task.time}</td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Bottom widgets */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Reputation */}
                <div className="card p-5">
                    <h3 className="text-white font-bold text-sm mb-3 flex items-center gap-2">
                        <Star className="w-4 h-4 text-amber-400" /> Your Reputation
                    </h3>
                    <div className="text-4xl font-black gradient-text mb-1">9,840</div>
                    <p className="text-slate-500 text-xs mb-3">Level 12 · Senior Verifier</p>
                    <div className="progress-bar mb-1">
                        <div className="progress-fill" style={{ width: '78%' }} />
                    </div>
                    <p className="text-xs text-slate-500">1,160 pts to Level 13</p>
                </div>

                {/* Badges */}
                <div className="card p-5">
                    <h3 className="text-white font-bold text-sm mb-3 flex items-center gap-2">
                        <Zap className="w-4 h-4 text-brand-400" /> Recent Badges
                    </h3>
                    <div className="flex flex-wrap gap-2">
                        {[
                            { name: 'Data Cleaner', emoji: '🧹', color: 'bg-blue-500/20 text-blue-300' },
                            { name: 'Image Ninja', emoji: '🥷', color: 'bg-purple-500/20 text-purple-300' },
                            { name: 'First Responder', emoji: '⚡', color: 'bg-amber-500/20 text-amber-300' },
                            { name: '7-Day Streak', emoji: '🔥', color: 'bg-rose-500/20 text-rose-300' },
                            { name: 'Accurate 100', emoji: '🎯', color: 'bg-emerald-500/20 text-emerald-300' },
                        ].map(({ name, emoji, color }) => (
                            <span key={name} className={`badge text-[10px] ${color}`}>{emoji} {name}</span>
                        ))}
                    </div>
                </div>

                {/* Quick actions */}
                <div className="card p-5 sm:col-span-2 lg:col-span-1">
                    <h3 className="text-white font-bold text-sm mb-3">Quick Actions</h3>
                    <div className="space-y-2">
                        {[
                            { label: 'Next Task', desc: '14 waiting', to: '/app/tasks', icon: CheckCircle, color: 'text-emerald-400 bg-emerald-500/10' },
                            { label: 'Review Conflicts', desc: '3 conflicts', to: '/app/audit', icon: AlertTriangle, color: 'text-rose-400 bg-rose-500/10' },
                            { label: 'New Project', desc: 'Create dataset', to: '/app/projects/create', icon: Target, color: 'text-brand-400 bg-brand-500/10' },
                        ].map(({ label, desc, to, icon: Icon, color }) => (
                            <Link key={label} to={to} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-colors group">
                                <div className={`w-8 h-8 rounded-lg ${color.split(' ')[1]} flex items-center justify-center flex-shrink-0`}>
                                    <Icon className={`w-4 h-4 ${color.split(' ')[0]}`} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-white text-xs font-semibold">{label}</p>
                                    <p className="text-slate-500 text-[10px]">{desc}</p>
                                </div>
                                <ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-slate-400 transition-colors" />
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
