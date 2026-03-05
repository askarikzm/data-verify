import {
    BarChart3, TrendingUp, TrendingDown, Activity, Clock,
    CheckCircle, AlertTriangle, Target, Download, Calendar
} from 'lucide-react'

// Simple SVG bar chart
function BarChart({ data, labels, color = '#6366f1' }) {
    const max = Math.max(...data)
    return (
        <div className="flex items-end gap-1 h-28">
            {data.map((v, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <div
                        className="w-full rounded-t-sm transition-all duration-700"
                        style={{ height: `${(v / max) * 100}%`, background: color, minHeight: 4, opacity: 0.85 }}
                    />
                    <span className="text-[9px] text-slate-600">{labels[i]}</span>
                </div>
            ))}
        </div>
    )
}

function LineChart({ data, color = 'url(#chartGrad)' }) {
    const max = Math.max(...data)
    const min = Math.min(...data)
    const norm = v => 90 - ((v - min) / (max - min)) * 80
    const pts = data.map((v, i) => `${(i / (data.length - 1)) * 290 + 5},${norm(v)}`).join(' ')
    const area = `${pts} 295,95 5,95`

    return (
        <svg viewBox="0 0 300 100" className="w-full h-16" preserveAspectRatio="none">
            <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="100%" stopColor="#34d399" />
                </linearGradient>
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
                </linearGradient>
            </defs>
            <polygon points={area} fill="url(#areaGrad)" />
            <polyline points={pts} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    )
}

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const throughputData = [420, 380, 560, 490, 710, 630, 550]
const accuracyData = [96.2, 97.1, 96.8, 97.9, 98.2, 97.5, 98.4]
const conflictData = [12, 8, 15, 9, 5, 11, 7]

const heatmapData = Array.from({ length: 7 }, () => Array.from({ length: 10 }, () => Math.random()))

export default function AnalyticsPage() {
    return (
        <div className="max-w-7xl mx-auto space-y-5 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-black text-white">Analytics</h1>
                    <p className="text-slate-400 text-sm mt-0.5">Platform-wide quality and throughput insights</p>
                </div>
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-2 rounded-xl text-xs text-slate-300">
                        <Calendar className="w-3.5 h-3.5 text-slate-500" /> Last 7 days
                    </div>
                    <button className="btn-secondary text-xs py-2 px-3">
                        <Download className="w-3.5 h-3.5" /> Export
                    </button>
                </div>
            </div>

            {/* KPI row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                    { label: 'Throughput', value: '4,740', sub: 'items validated this week', icon: Activity, color: 'text-brand-400', trend: '+8%', up: true },
                    { label: 'Platform Accuracy', value: '97.7%', sub: 'weighted consensus accuracy', icon: Target, color: 'text-emerald-400', trend: '+0.3%', up: true },
                    { label: 'Avg Resolution Time', value: '4.2 min', sub: 'per task end-to-end', icon: Clock, color: 'text-amber-400', trend: '-12%', up: true },
                    { label: 'Active Conflicts', value: '3', sub: 'of 4,740 tasks', icon: AlertTriangle, color: 'text-rose-400', trend: '-40%', up: true },
                ].map(({ label, value, sub, icon: Icon, color, trend, up }) => (
                    <div key={label} className="stat-card">
                        <div className="flex items-center justify-between">
                            <span className="text-slate-500 text-xs">{label}</span>
                            <Icon className={`w-4 h-4 ${color}`} />
                        </div>
                        <div className="text-2xl font-black text-white">{value}</div>
                        <div className="flex items-center justify-between">
                            <span className="text-slate-500 text-[10px]">{sub}</span>
                            <span className={`text-[10px] font-bold flex items-center gap-0.5 ${up ? 'text-emerald-400' : 'text-rose-400'}`}>
                                {up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />} {trend}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts row */}
            <div className="grid lg:grid-cols-3 gap-4">
                {/* Throughput */}
                <div className="card p-5 lg:col-span-2">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h2 className="text-white font-bold text-sm">Daily Throughput</h2>
                            <p className="text-slate-500 text-xs">Items validated per day</p>
                        </div>
                        <div className="badge badge-green text-[10px]">↑ 8% vs last week</div>
                    </div>
                    <BarChart data={throughputData} labels={days} color="#6366f1" />
                </div>

                {/* Accuracy trend */}
                <div className="card p-5">
                    <div className="mb-3">
                        <h2 className="text-white font-bold text-sm">Accuracy Trend</h2>
                        <p className="text-slate-500 text-xs">Weighted consensus %</p>
                    </div>
                    <div className="flex items-baseline gap-1 mb-3">
                        <span className="text-3xl font-black gradient-text">97.7%</span>
                        <span className="text-emerald-400 text-xs font-bold">▲ 0.3%</span>
                    </div>
                    <LineChart data={accuracyData} />
                    <div className="flex justify-between mt-1">
                        {days.map(d => <span key={d} className="text-[9px] text-slate-600">{d}</span>)}
                    </div>
                </div>
            </div>

            {/* Disagreement Heatmap */}
            <div className="card p-5">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h2 className="text-white font-bold text-sm">Disagreement Heatmap</h2>
                        <p className="text-slate-500 text-xs">Dataset sections with highest annotator disagreement (lighter = more conflict)</p>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-brand-900 inline-block" /> Low</span>
                        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-brand-400 inline-block" /> High</span>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <div className="grid gap-1 min-w-[360px]" style={{ gridTemplateColumns: `repeat(10, 1fr)` }}>
                        {heatmapData.flat().map((v, i) => (
                            <div
                                key={i}
                                className="aspect-square rounded-sm transition-opacity"
                                style={{
                                    background: `rgba(99, 102, 241, ${v * 0.8 + 0.1})`,
                                }}
                                title={`Conflict intensity: ${(v * 100).toFixed(0)}%`}
                            />
                        ))}
                    </div>
                    <div className="flex justify-between mt-2 text-[10px] text-slate-600">
                        {Array.from({ length: 10 }, (_, i) => <span key={i}>Batch {i + 1}</span>)}
                    </div>
                </div>
            </div>

            {/* Bottom row */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Conflict rate */}
                <div className="card p-5">
                    <h2 className="text-white font-bold text-sm mb-1">Conflict Rate</h2>
                    <p className="text-slate-500 text-xs mb-3">Conflicts per 100 tasks</p>
                    <BarChart data={conflictData} labels={days} color="#f43f5e" />
                </div>

                {/* Task type breakdown */}
                <div className="card p-5">
                    <h2 className="text-white font-bold text-sm mb-4">Task Type Breakdown</h2>
                    <div className="space-y-3">
                        {[
                            { label: 'Text', pct: 54, color: '#6366f1' },
                            { label: 'Image', pct: 31, color: '#a855f7' },
                            { label: 'Numeric', pct: 15, color: '#06b6d4' },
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
                </div>

                {/* AI efficiency */}
                <div className="card p-5 sm:col-span-2 lg:col-span-1">
                    <h2 className="text-white font-bold text-sm mb-4">AI Efficiency</h2>
                    <div className="space-y-3">
                        {[
                            { label: 'Auto-Validated (>95% conf)', val: '68%', color: '#34d399', icon: CheckCircle },
                            { label: 'Human-Reviewed', val: '27%', color: '#6366f1', icon: Activity },
                            { label: 'Low Confidence', val: '5%', color: '#f59e0b', icon: AlertTriangle },
                        ].map(({ label, val, color, icon: Icon }) => (
                            <div key={label} className="flex items-center gap-3">
                                <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${color}22` }}>
                                    <Icon className="w-3.5 h-3.5" style={{ color }} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-slate-400 text-xs truncate">{label}</p>
                                </div>
                                <span className="text-white text-sm font-bold flex-shrink-0">{val}</span>
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 pt-3 border-t border-white/5 text-center">
                        <p className="text-xs text-slate-500">AI saved an estimated</p>
                        <p className="text-2xl font-black gradient-text">127 hrs</p>
                        <p className="text-xs text-slate-500">of human validation this week</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
