import { useState } from 'react'
import {
    ShieldAlert, CheckCircle, Brain, ChevronDown, ChevronUp,
    Clock, AlertTriangle, Eye, MessageSquare, Award, Filter, Users
} from 'lucide-react'

const conflicts = [
    {
        id: 1,
        title: 'Medical Image – Lesion Classification',
        project: 'Medical Image Labeling',
        priority: 'critical',
        type: 'Image',
        created: '4 hours ago',
        status: 'pending',
        verifierA: { name: 'Maya R.', answer: 'Benign', confidence: 'High' },
        verifierB: { name: 'James W.', answer: 'Malignant', confidence: 'Medium' },
        aiSuggestion: 'Benign',
        aiConfidence: 71,
        context: 'This cell shows irregular boundaries but within norms for patient age group (74).'
    },
    {
        id: 2,
        title: 'Customer Review – Sentiment Edge Case',
        project: 'Sentiment Analysis – E-Commerce',
        priority: 'high',
        type: 'Text',
        created: '1 day ago',
        status: 'pending',
        verifierA: { name: 'Sophie M.', answer: 'Positive', confidence: 'Medium' },
        verifierB: { name: 'Raj P.', answer: 'Neutral', confidence: 'High' },
        aiSuggestion: 'Positive',
        aiConfidence: 65,
        context: '"The product is decent, I guess. Does what it says on the box. Won\'t be buying again though."'
    },
    {
        id: 3,
        title: 'Financial Transaction – Fraud Classifier',
        project: 'Financial Outlier Detection',
        priority: 'medium',
        type: 'Numeric',
        created: '2 days ago',
        status: 'escalated',
        verifierA: { name: 'Chen L.', answer: 'Outlier', confidence: 'High' },
        verifierB: { name: 'Amara O.', answer: 'Normal', confidence: 'Medium' },
        aiSuggestion: 'Outlier',
        aiConfidence: 88,
        context: 'Transaction of $8,400 from a region with avg of $120. VPN detected on same session.'
    },
]

const priorityConfig = {
    critical: { cls: 'badge-red', dot: 'bg-rose-400', label: 'Critical' },
    high: { cls: 'badge-yellow', dot: 'bg-amber-400', label: 'High' },
    medium: { cls: 'badge-brand', dot: 'bg-brand-400', label: 'Medium' },
}

const typeColors = { Text: 'badge-brand', Image: 'bg-purple-500/20 text-purple-300', Numeric: 'bg-cyan-500/20 text-cyan-300' }

function ConflictCard({ c }) {
    const [expanded, setExpanded] = useState(true)
    const [decision, setDecision] = useState(null)
    const [decided, setDecided] = useState(false)
    const pcfg = priorityConfig[c.priority]

    const handleDecide = (answer) => {
        setDecision(answer)
        setDecided(true)
    }

    return (
        <div className={`card ${decided ? 'opacity-60' : ''} transition-opacity`}>
            {/* Header */}
            <button
                onClick={() => setExpanded(v => !v)}
                className="w-full flex items-start justify-between gap-3 p-4 hover:bg-white/2 transition-colors text-left"
            >
                <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className={`badge text-[10px] ${pcfg.cls}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${pcfg.dot}`} />
                            {pcfg.label}
                        </span>
                        <span className={`badge text-[10px] ${typeColors[c.type]}`}>{c.type}</span>
                        {c.status === 'escalated' && <span className="badge badge-red text-[10px]">⬆ Escalated</span>}
                    </div>
                    <h3 className="text-white font-bold text-sm">{c.title}</h3>
                    <p className="text-slate-500 text-xs">{c.project} · {c.created}</p>
                </div>
                {expanded ? <ChevronUp className="w-4 h-4 text-slate-500 flex-shrink-0 mt-1" /> : <ChevronDown className="w-4 h-4 text-slate-500 flex-shrink-0 mt-1" />}
            </button>

            {expanded && (
                <div className="px-4 pb-4 space-y-4 border-t border-white/5">
                    {/* Context */}
                    <div className="mt-3 p-3 rounded-xl bg-white/3 text-slate-300 text-sm italic leading-relaxed">
                        {c.context}
                    </div>

                    {/* Verifier responses */}
                    <div className="grid sm:grid-cols-2 gap-3">
                        {[c.verifierA, c.verifierB].map((v, i) => (
                            <div key={i} className={`p-3 rounded-xl border ${i === 0 ? 'border-brand-500/20 bg-brand-500/5' : 'border-amber-500/20 bg-amber-500/5'}`}>
                                <div className="flex items-center gap-2 mb-2">
                                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center text-[10px] text-white font-bold">
                                        {v.name.split(' ').map(n => n[0]).join('')}
                                    </div>
                                    <div>
                                        <p className="text-white text-[11px] font-semibold">{v.name}</p>
                                        <p className="text-slate-500 text-[10px]">Verifier {i + 1}</p>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className={`text-sm font-bold ${i === 0 ? 'text-brand-300' : 'text-amber-300'}`}>{v.answer}</span>
                                    <span className="text-xs text-slate-500">{v.confidence} conf.</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* AI recommendation */}
                    <div className="p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/20">
                        <div className="flex items-center gap-2 mb-1">
                            <Brain className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-xs text-emerald-400 font-semibold">AI Recommendation</span>
                            <span className="ml-auto badge badge-green text-[10px]">{c.aiConfidence}% confidence</span>
                        </div>
                        <p className="text-white text-sm font-bold">{c.aiSuggestion}</p>
                    </div>

                    {/* Arbitration actions */}
                    {!decided ? (
                        <div>
                            <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-2">Arbitrate</p>
                            <div className="flex flex-wrap gap-2">
                                {[c.verifierA.answer, c.verifierB.answer, 'Escalate Further'].map(opt => (
                                    <button
                                        key={opt}
                                        onClick={() => handleDecide(opt)}
                                        className={`btn-secondary text-xs py-2 px-3 ${opt === 'Escalate Further' ? 'text-amber-300 border-amber-500/30 hover:bg-amber-500/10' : ''}`}
                                    >
                                        {opt === c.verifierA.answer && <CheckCircle className="w-3.5 h-3.5 text-brand-400" />}
                                        {opt === c.verifierB.answer && <CheckCircle className="w-3.5 h-3.5 text-amber-400" />}
                                        {opt === 'Escalate Further' && <AlertTriangle className="w-3.5 h-3.5" />}
                                        {opt}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="flex items-center gap-2 p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                            <CheckCircle className="w-4 h-4 text-emerald-400" />
                            <span className="text-emerald-300 text-sm font-semibold">Resolved: <em>{decision}</em></span>
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}

export default function AuditQueuePage() {
    const [filter, setFilter] = useState('all')

    const filtered = conflicts.filter(c => filter === 'all' || c.priority === filter)

    return (
        <div className="max-w-3xl mx-auto space-y-5 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-black text-white flex items-center gap-2">
                        <ShieldAlert className="w-6 h-6 text-rose-400" /> Audit Queue
                    </h1>
                    <p className="text-slate-400 text-sm mt-0.5">{conflicts.length} conflicts need arbitration</p>
                </div>
                <div className="flex gap-2">
                    <div className="flex gap-1.5 bg-white/5 p-1 rounded-xl border border-white/5">
                        {['all', 'critical', 'high', 'medium'].map(f => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${filter === f ? 'bg-brand-600 text-white' : 'text-slate-400 hover:text-white'}`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3">
                {[
                    { label: 'Pending', value: 2, color: 'text-amber-400', icon: Clock },
                    { label: 'Escalated', value: 1, color: 'text-rose-400', icon: AlertTriangle },
                    { label: 'Resolved Today', value: 7, color: 'text-emerald-400', icon: CheckCircle },
                ].map(({ label, value, color, icon: Icon }) => (
                    <div key={label} className="stat-card">
                        <Icon className={`w-4 h-4 ${color}`} />
                        <div className={`text-2xl font-black ${color}`}>{value}</div>
                        <div className="text-slate-500 text-xs">{label}</div>
                    </div>
                ))}
            </div>

            {/* Conflict Cards */}
            <div className="space-y-3">
                {filtered.map(c => <ConflictCard key={c.id} c={c} />)}
            </div>
        </div>
    )
}
