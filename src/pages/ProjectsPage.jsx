import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
    Plus, Search, Filter, MoreHorizontal, CheckCircle,
    Clock, AlertTriangle, Users, Eye, Layers, SlidersHorizontal,
    Image, FileText, Hash, Archive, TrendingUp
} from 'lucide-react'

const projects = [
    {
        id: 1, name: 'Medical Image Labeling', type: 'Image', status: 'active',
        progress: 74, total: 10000, done: 7400, accuracy: 98.2, contributors: 24,
        owner: 'Dr. Chen', created: '2 weeks ago', priority: 'high',
    },
    {
        id: 2, name: 'Sentiment Analysis – E-Commerce', type: 'Text', status: 'active',
        progress: 45, total: 50000, done: 22500, accuracy: 97.1, contributors: 87,
        owner: 'Marcus T.', created: '1 month ago', priority: 'medium',
    },
    {
        id: 3, name: 'Financial Outlier Detection', type: 'Numeric', status: 'conflict',
        progress: 62, total: 8000, done: 4960, accuracy: 94.5, contributors: 15,
        owner: 'Priya S.', created: '3 weeks ago', priority: 'high',
    },
    {
        id: 4, name: 'Legal NER Corpus', type: 'Text', status: 'active',
        progress: 91, total: 20000, done: 18200, accuracy: 99.1, contributors: 42,
        owner: 'James W.', created: '2 months ago', priority: 'low',
    },
    {
        id: 5, name: 'Product Defect Detection', type: 'Image', status: 'paused',
        progress: 28, total: 15000, done: 4200, accuracy: 96.3, contributors: 31,
        owner: 'Aisha K.', created: '1 week ago', priority: 'medium',
    },
    {
        id: 6, name: 'Customer Churn Labels', type: 'Numeric', status: 'completed',
        progress: 100, total: 5000, done: 5000, accuracy: 98.8, contributors: 19,
        owner: 'Tom R.', created: '3 months ago', priority: 'low',
    },
]

const typeIcon = { Text: FileText, Image, Numeric: Hash }
const typeColors = { Text: 'badge-brand', Image: 'bg-purple-500/20 text-purple-300', Numeric: 'bg-cyan-500/20 text-cyan-300' }
const statusConfig = {
    active: { label: 'Active', cls: 'badge-green' },
    conflict: { label: 'Conflict', cls: 'badge-red' },
    paused: { label: 'Paused', cls: 'badge-yellow' },
    completed: { label: 'Completed', cls: 'badge-slate' },
}
const priorityDot = { high: 'bg-rose-400', medium: 'bg-amber-400', low: 'bg-emerald-400' }

export default function ProjectsPage() {
    const [search, setSearch] = useState('')
    const [filter, setFilter] = useState('all')

    const filtered = projects.filter(p => {
        const matchSearch = p.name.toLowerCase().includes(search.toLowerCase())
        const matchFilter = filter === 'all' || p.status === filter
        return matchSearch && matchFilter
    })

    return (
        <div className="space-y-5 max-w-7xl mx-auto animate-fade-in">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-black text-white">Projects</h1>
                    <p className="text-slate-400 text-sm mt-0.5">{projects.length} total · {projects.filter(p => p.status === 'active').length} active</p>
                </div>
                <Link to="/app/projects/create" className="btn-primary self-start">
                    <Plus className="w-4 h-4" /> New Project
                </Link>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder="Search projects..."
                        className="input-field pl-9 h-10"
                    />
                </div>
                <div className="flex gap-2 overflow-x-auto scrollbar-hidden">
                    {['all', 'active', 'conflict', 'paused', 'completed'].map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-3 py-2 rounded-lg text-xs font-semibold capitalize whitespace-nowrap transition-all ${filter === f ? 'bg-brand-600 text-white' : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white border border-white/10'}`}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            {/* Project Cards */}
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {filtered.map(proj => {
                    const TypeIcon = typeIcon[proj.type]
                    const { label: statusLabel, cls: statusCls } = statusConfig[proj.status]
                    return (
                        <div key={proj.id} className="card-hover p-5 flex flex-col gap-3 group">
                            {/* Top row */}
                            <div className="flex items-start justify-between gap-2">
                                <div className="flex items-center gap-2.5 min-w-0">
                                    <div className="w-9 h-9 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center flex-shrink-0">
                                        <TypeIcon className="w-4 h-4 text-brand-400" />
                                    </div>
                                    <div className="min-w-0">
                                        <h3 className="text-white font-bold text-sm leading-tight line-clamp-1">{proj.name}</h3>
                                        <p className="text-slate-500 text-[10px]">by {proj.owner} · {proj.created}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-1.5 flex-shrink-0">
                                    <span title={proj.priority} className={`w-2 h-2 rounded-full flex-shrink-0 ${priorityDot[proj.priority]}`} />
                                    <span className={`badge text-[10px] ${statusCls}`}>{statusLabel}</span>
                                </div>
                            </div>

                            {/* Progress */}
                            <div>
                                <div className="flex justify-between text-xs mb-1.5">
                                    <span className="text-slate-400">{proj.done.toLocaleString()} / {proj.total.toLocaleString()} items</span>
                                    <span className="text-white font-semibold">{proj.progress}%</span>
                                </div>
                                <div className="progress-bar">
                                    <div
                                        className="progress-fill"
                                        style={{ width: `${proj.progress}%`, background: proj.progress === 100 ? 'linear-gradient(to right,#059669,#34d399)' : undefined }}
                                    />
                                </div>
                            </div>

                            {/* Meta row */}
                            <div className="flex items-center gap-3">
                                <span className={`badge text-[10px] ${typeColors[proj.type]}`}>{proj.type}</span>
                                <div className="flex items-center gap-1 text-slate-500 text-xs">
                                    <Users className="w-3 h-3" /> {proj.contributors}
                                </div>
                                <div className="flex items-center gap-1 text-slate-500 text-xs">
                                    <TrendingUp className="w-3 h-3" /> {proj.accuracy}%
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-2 pt-1 border-t border-white/5 mt-auto">
                                <Link to={`/app/projects/${proj.id}/stats`} className="btn-ghost text-xs px-2 py-1.5 flex-1 justify-center">
                                    <Eye className="w-3 h-3" /> View Stats
                                </Link>
                                <Link to="/app/tasks" className="btn-primary text-xs px-3 py-1.5 flex-1 justify-center">
                                    Work on It
                                </Link>
                            </div>
                        </div>
                    )
                })}
            </div>

            {filtered.length === 0 && (
                <div className="col-span-3 card p-12 text-center">
                    <Archive className="w-10 h-10 text-slate-600 mx-auto mb-3" />
                    <p className="text-slate-400 text-sm">No projects match your search.</p>
                </div>
            )}
        </div>
    )
}
