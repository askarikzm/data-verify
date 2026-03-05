import { Link, useParams } from 'react-router-dom'
import {
    ChevronLeft, TrendingUp, TrendingDown, Users, CheckCircle,
    AlertTriangle, Brain, Clock, Activity, BarChart2, Download,
    Eye
} from 'lucide-react'

const dailyData = [88, 94, 78, 91, 97, 93, 89, 96, 98, 95, 97, 99]
const labels = ['8h', '9h', '10h', '11h', '12h', '1p', '2p', '3p', '4p', '5p', '6p', '7p']

function MiniBar({ data }) {
    const max = Math.max(...data)
    return (
        <div className="flex items-end gap-0.5 h-16">
            {data.map((v, i) => (
                <div
                    key={i}
                    className="flex-1 rounded-t-sm opacity-80 hover:opacity-100 transition-opacity"
                    style={{ height: `${(v / max) * 100}%`, background: 'linear-gradient(to top, #4f46e5, #818cf8)' }}
                    title={`${labels[i]}: ${v}%`}
                />
            ))}
        </div>
    )
}

const contributors = [
    { name: 'Maya Rodriguez', avatar: 'MR', tasks: 421, accuracy: 99.2, pts: 4200 },
    { name: 'James Wei', avatar: 'JW', tasks: 387, accuracy: 98.7, pts: 3870 },
    { name: 'Sophie Müller', avatar: 'SM', tasks: 312, accuracy: 97.9, pts: 3120 },
    { name: 'Raj Patel', avatar: 'RP', tasks: 298, accuracy: 98.1, pts: 2980 },
    { name: 'Chen Liu', avatar: 'CL', tasks: 256, accuracy: 97.4, pts: 2560 },
]

export default function ProjectStatsPage() {
    const { id } = useParams()

    return (
        <div className="max-w-5xl mx-auto space-y-5 animate-fade-in">
            {/* Header */}
            <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                    <Link to="/app/projects" className="btn-ghost p-2">
                        <ChevronLeft className="w-4 h-4" />
                    </Link>
                    <div>
                        <div className="flex items-center gap-2 flex-wrap">
                            <h1 className="text-xl font-black text-white">Medical Image Labeling</h1>
                            <span className="badge-green badge text-[10px]">Active</span>
                        </div>
                        <p className="text-slate-400 text-xs mt-0.5">Project #{id} · Created 2 weeks ago · Owner: Dr. Chen</p>
                    </div>
                </div>
                <button className="btn-secondary text-xs py-2 flex-shrink-0">
                    <Download className="w-3.5 h-3.5" /> Export
                </button>
            </div>

            {/* KPI row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                    { label: 'Items Validated', value: '7,400', sub: 'of 10,000 total', icon: CheckCircle, color: 'text-emerald-400' },
                    { label: 'Overall Accuracy', value: '98.2%', sub: '▲ 0.4% this week', icon: TrendingUp, color: 'text-brand-400' },
                    { label: 'Active Contributors', value: '24', sub: '87 total joined', icon: Users, color: 'text-amber-400' },
                    { label: 'Open Conflicts', value: '2', sub: 'of 7,400 validated', icon: AlertTriangle, color: 'text-rose-400' },
                ].map(({ label, value, sub, icon: Icon, color }) => (
                    <div key={label} className="stat-card">
                        <div className="flex items-center justify-between">
                            <span className="text-slate-500 text-xs">{label}</span>
                            <Icon className={`w-4 h-4 ${color}`} />
                        </div>
                        <div className="text-2xl font-black text-white">{value}</div>
                        <div className="text-slate-500 text-[10px]">{sub}</div>
                    </div>
                ))}
            </div>

            {/* Progress */}
            <div className="card p-5">
                <div className="flex items-center justify-between mb-3">
                    <h2 className="text-white font-bold text-sm">Overall Progress</h2>
                    <span className="text-white font-black text-lg">74%</span>
                </div>
                <div className="progress-bar h-3 mb-2">
                    <div className="progress-fill h-full" style={{ width: '74%' }} />
                </div>
                <div className="flex justify-between text-xs text-slate-500">
                    <span>7,400 validated</span>
                    <span>1,800 in review</span>
                    <span>800 remaining</span>
                </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-4">
                {/* Accuracy over time */}
                <div className="card p-5">
                    <h2 className="text-white font-bold text-sm mb-1">Accuracy Over Time (Today)</h2>
                    <p className="text-slate-500 text-xs mb-3">Weighted consensus accuracy by hour</p>
                    <MiniBar data={dailyData} />
                    <div className="flex justify-between mt-1">
                        {labels.map(l => <span key={l} className="text-[9px] text-slate-600">{l}</span>)}
                    </div>
                </div>

                {/* AI performance */}
                <div className="card p-5">
                    <h2 className="text-white font-bold text-sm mb-4 flex items-center gap-2">
                        <Brain className="w-4 h-4 text-brand-400" /> AI Performance
                    </h2>
                    <div className="space-y-3">
                        {[
                            { label: 'Auto-Validated', pct: 54, color: '#34d399' },
                            { label: 'Human-Reviewed', pct: 38, color: '#6366f1' },
                            { label: 'Low Confidence / Flagged', pct: 8, color: '#f59e0b' },
                        ].map(({ label, pct, color }) => (
                            <div key={label}>
                                <div className="flex justify-between text-xs mb-1">
                                    <span className="text-slate-400">{label}</span>
                                    <span className="text-white font-semibold">{pct}%</span>
                                </div>
                                <div className="progress-bar">
                                    <div className="h-full rounded-full" style={{ width: `${pct}%`, background: color }} />
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 pt-3 border-t border-white/5 grid grid-cols-2 gap-2">
                        {[
                            { label: 'Avg Confidence', value: '91.4%', color: 'text-brand-300' },
                            { label: 'Model Version', value: 'GPT-4o', color: 'text-slate-300' },
                        ].map(({ label, value, color }) => (
                            <div key={label}>
                                <p className="text-slate-500 text-[10px]">{label}</p>
                                <p className={`text-sm font-bold ${color}`}>{value}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Top contributors */}
            <div className="card p-5">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-white font-bold text-sm">Top Contributors</h2>
                    <button className="text-brand-400 text-xs hover:text-brand-300 transition-colors">View All</button>
                </div>
                <div className="overflow-x-auto -mx-1">
                    <table className="w-full text-sm min-w-[420px]">
                        <thead>
                            <tr className="border-b border-white/5">
                                {['Contributor', 'Tasks Done', 'Accuracy', 'Points Earned'].map(h => (
                                    <th key={h} className="px-2 pb-2.5 text-left text-xs text-slate-500 font-semibold uppercase tracking-wider">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {contributors.map((c, i) => (
                                <tr key={c.name} className="border-b border-white/3 hover:bg-white/2">
                                    <td className="py-3 px-2">
                                        <div className="flex items-center gap-2">
                                            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center text-[10px] text-white font-bold flex-shrink-0">
                                                {c.avatar}
                                            </div>
                                            <span className="text-slate-200 text-xs font-medium">{c.name}</span>
                                        </div>
                                    </td>
                                    <td className="py-3 px-2 text-white text-xs font-semibold">{c.tasks}</td>
                                    <td className="py-3 px-2">
                                        <span className={`text-xs font-bold ${c.accuracy >= 99 ? 'text-emerald-400' : c.accuracy >= 98 ? 'text-amber-400' : 'text-slate-400'}`}>
                                            {c.accuracy}%
                                        </span>
                                    </td>
                                    <td className="py-3 px-2 text-brand-300 text-xs font-bold">+{c.pts.toLocaleString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Recent activity feed */}
            <div className="card p-5">
                <h2 className="text-white font-bold text-sm mb-4 flex items-center gap-2">
                    <Activity className="w-4 h-4 text-brand-400" /> Live Activity Feed
                </h2>
                <div className="space-y-2.5">
                    {[
                        { msg: 'Maya R. validated item #7,400 – Benign mass (98% confidence)', time: '12s ago', icon: CheckCircle, color: 'text-emerald-400' },
                        { msg: 'AI auto-validated 14 items with >95% confidence', time: '1m ago', icon: Brain, color: 'text-brand-400' },
                        { msg: 'Conflict flagged on item #6,892 – awaiting arbitration', time: '4m ago', icon: AlertTriangle, color: 'text-rose-400' },
                        { msg: 'James W. joined the project', time: '8m ago', icon: Users, color: 'text-amber-400' },
                        { msg: 'Gold set check passed for Sophie M. (100%)', time: '15m ago', icon: CheckCircle, color: 'text-emerald-400' },
                    ].map(({ msg, time, icon: Icon, color }) => (
                        <div key={msg} className="flex items-start gap-2.5">
                            <Icon className={`w-3.5 h-3.5 ${color} flex-shrink-0 mt-0.5`} />
                            <p className="text-slate-300 text-xs flex-1">{msg}</p>
                            <span className="text-slate-600 text-[10px] flex-shrink-0">{time}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
