import { useState } from 'react'
import {
    ChevronLeft, ChevronRight, Zap, SkipForward, AlertCircle,
    ThumbsUp, ThumbsDown, Flag, Info, Brain, Eye, BarChart2,
    Clock, CheckSquare, Type, Hash, Image as Img
} from 'lucide-react'

const TASKS = [
    {
        id: 1,
        type: 'text',
        project: 'Sentiment Analysis – E-Commerce',
        question: 'Classify the sentiment of this product review.',
        content: '"I ordered this blender three weeks ago and honestly it\'s been a total game changer. The motor is super powerful, the design is sleek, and cleanup is effortless. Definitely worth every penny – would recommend to anyone!"',
        aiSuggestion: 'Positive',
        aiConfidence: 92,
        options: ['Positive', 'Negative', 'Neutral', 'Mixed'],
        taskNum: 1, total: 14,
        goldSet: false,
    },
    {
        id: 2,
        type: 'numeric',
        project: 'Financial Outlier Detection',
        question: 'Is this transaction amount an outlier for the given customer profile?',
        content: null,
        numericData: {
            value: 15420.00, currency: 'USD', label: 'Transaction Amount',
            mean: 342.50, stddev: 210.80, zScore: 71.7,
            profile: 'Retail customer, avg monthly spend: $342.50, max historical: $1,200.00'
        },
        aiSuggestion: 'Outlier',
        aiConfidence: 98,
        options: ['Outlier', 'Normal', 'Uncertain'],
        taskNum: 2, total: 14,
        goldSet: true,
    },
]

const typeColor = { text: 'text-brand-400 bg-brand-500/10', numeric: 'text-cyan-400 bg-cyan-500/10', image: 'text-purple-400 bg-purple-500/10' }
const typeIcon = { text: Type, numeric: Hash, image: Img }

function ConfidenceMeter({ value }) {
    const color = value >= 90 ? 'text-emerald-400' : value >= 75 ? 'text-amber-400' : 'text-rose-400'
    return (
        <div className="flex items-center gap-2">
            <div className="text-xs text-slate-400">Confidence</div>
            <div className="flex-1 progress-bar max-w-[80px]">
                <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${value}%`, background: value >= 90 ? '#34d399' : value >= 75 ? '#f59e0b' : '#f43f5e' }}
                />
            </div>
            <span className={`text-xs font-bold ${color}`}>{value}%</span>
        </div>
    )
}

export default function TaskInterfacePage() {
    const [taskIdx, setTaskIdx] = useState(0)
    const [selected, setSelected] = useState(null)
    const [showAiHint, setShowAiHint] = useState(false)
    const [submitted, setSubmitted] = useState(false)
    const [mode, setMode] = useState('text') // text | image | numeric

    const task = TASKS[Math.min(taskIdx, TASKS.length - 1)]

    const handleSubmit = () => {
        if (!selected) return
        setSubmitted(true)
        setTimeout(() => {
            setSubmitted(false)
            setSelected(null)
            setShowAiHint(false)
            setTaskIdx(i => Math.min(i + 1, TASKS.length - 1))
        }, 800)
    }

    const TypeIcon = typeIcon[task.type] || Type

    return (
        <div className="max-w-4xl mx-auto animate-fade-in">
            {/* Header */}
            <div className="flex items-center justify-between mb-5">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <span className={`w-6 h-6 rounded-lg ${typeColor[task.type]} flex items-center justify-center`}>
                            <TypeIcon className="w-3.5 h-3.5" />
                        </span>
                        <span className="text-slate-400 text-xs">{task.project}</span>
                        {task.goldSet && (
                            <span className="badge badge-yellow text-[10px]">
                                <Eye className="w-2.5 h-2.5" /> Gold Set
                            </span>
                        )}
                    </div>
                    <h1 className="text-xl font-black text-white">Task {task.taskNum} of {task.total}</h1>
                </div>

                <div className="flex items-center gap-2 text-slate-400 text-xs">
                    <Clock className="w-3.5 h-3.5" />
                    <span className="font-mono">02:34</span>
                </div>
            </div>

            {/* Progress */}
            <div className="progress-bar mb-5">
                <div className="progress-fill" style={{ width: `${(task.taskNum / task.total) * 100}%` }} />
            </div>

            <div className="grid lg:grid-cols-3 gap-4">
                {/* Main task panel */}
                <div className="lg:col-span-2 space-y-4">
                    {/* Question */}
                    <div className="card p-5">
                        <h2 className="text-white font-bold mb-4">{task.question}</h2>

                        {/* Content area */}
                        {task.type === 'text' && task.content && (
                            <div className="bg-white/3 border border-white/8 rounded-xl p-4 text-slate-300 text-sm leading-relaxed italic">
                                {task.content}
                            </div>
                        )}

                        {task.type === 'numeric' && task.numericData && (
                            <div className="space-y-3">
                                <div className="bg-white/3 border border-white/8 rounded-xl p-4">
                                    <p className="text-xs text-slate-500 mb-1">{task.numericData.label}</p>
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-3xl font-black text-white">${task.numericData.value.toLocaleString()}</span>
                                        <span className="text-slate-500 text-sm">{task.numericData.currency}</span>
                                    </div>
                                </div>
                                <div className="grid grid-cols-3 gap-2">
                                    {[
                                        { label: 'Customer Mean', value: `$${task.numericData.mean}` },
                                        { label: 'Std Dev', value: `$${task.numericData.stddev}` },
                                        { label: 'Z-Score', value: task.numericData.zScore, highlight: true },
                                    ].map(({ label, value, highlight }) => (
                                        <div key={label} className={`rounded-xl p-3 text-center ${highlight ? 'bg-rose-500/10 border border-rose-500/20' : 'bg-white/3 border border-white/5'}`}>
                                            <p className="text-[10px] text-slate-500 mb-0.5">{label}</p>
                                            <p className={`text-sm font-bold ${highlight ? 'text-rose-300' : 'text-white'}`}>{value}</p>
                                        </div>
                                    ))}
                                </div>
                                <p className="text-xs text-slate-500 bg-white/3 rounded-lg p-2.5 border border-white/5">
                                    <Info className="w-3 h-3 inline mr-1 text-brand-400" />
                                    {task.numericData.profile}
                                </p>
                            </div>
                        )}

                        {task.type === 'image' && (
                            <div className="h-48 bg-white/3 rounded-xl border border-white/10 flex items-center justify-center">
                                <div className="text-center text-slate-500">
                                    <Img className="w-10 h-10 mx-auto mb-2 opacity-50" />
                                    <p className="text-xs">Image asset would appear here</p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* AI Hint toggle */}
                    <div className="card overflow-hidden">
                        <button
                            onClick={() => setShowAiHint(v => !v)}
                            className="w-full flex items-center justify-between p-4 hover:bg-white/3 transition-colors"
                        >
                            <div className="flex items-center gap-2">
                                <Brain className="w-4 h-4 text-brand-400" />
                                <span className="text-sm font-semibold text-white">AI Suggestion</span>
                                <span className="badge badge-brand text-[10px]">Hint Available</span>
                            </div>
                            {showAiHint ? <ChevronLeft className="w-4 h-4 text-slate-500 rotate-90" /> : <ChevronRight className="w-4 h-4 text-slate-500 rotate-90" />}
                        </button>

                        {showAiHint && (
                            <div className="px-4 pb-4 border-t border-white/5">
                                <div className="mt-3 p-3 rounded-xl bg-brand-500/5 border border-brand-500/20">
                                    <p className="text-xs text-slate-400 mb-1">AI suggests:</p>
                                    <div className="flex items-center justify-between">
                                        <span className="text-brand-300 font-bold">{task.aiSuggestion}</span>
                                        <ConfidenceMeter value={task.aiConfidence} />
                                    </div>
                                    <p className="text-[10px] text-slate-500 mt-2">Use this as a hint only – your independent judgment matters.</p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Options */}
                    <div className="card p-4">
                        <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-3">Select Your Answer</p>
                        <div className="grid grid-cols-2 gap-2">
                            {task.options.map(opt => (
                                <button
                                    key={opt}
                                    onClick={() => setSelected(opt)}
                                    className={`flex items-center gap-2 p-3 rounded-xl border text-sm font-semibold transition-all duration-150 ${selected === opt
                                            ? 'border-brand-500 bg-brand-500/15 text-brand-300 shadow-glow-sm'
                                            : 'border-white/10 bg-white/3 text-slate-300 hover:border-white/25 hover:bg-white/5'
                                        }`}
                                >
                                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${selected === opt ? 'border-brand-500' : 'border-slate-600'}`}>
                                        {selected === opt && <div className="w-1.5 h-1.5 rounded-full bg-brand-400" />}
                                    </div>
                                    {opt}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Side panel */}
                <div className="space-y-3">
                    {/* Action buttons */}
                    <div className="card p-4 space-y-2">
                        <button
                            onClick={handleSubmit}
                            disabled={!selected || submitted}
                            className={`btn-primary w-full justify-center py-3 ${submitted ? 'bg-emerald-600' : ''}`}
                        >
                            {submitted ? <><CheckSquare className="w-4 h-4" /> Submitted!</> : <>Submit Answer</>}
                        </button>
                        <button className="btn-secondary w-full justify-center py-2">
                            <SkipForward className="w-4 h-4" /> Skip Task
                        </button>
                        <button className="btn-ghost w-full justify-center text-amber-400 hover:text-amber-300 hover:bg-amber-500/10 py-2">
                            <Flag className="w-4 h-4" /> Report Error
                        </button>
                    </div>

                    {/* Task info */}
                    <div className="card p-4 space-y-3">
                        <h3 className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Task Info</h3>
                        {[
                            { label: 'Difficulty', value: 'Medium', color: 'text-amber-400' },
                            { label: 'Reward', value: '+45 pts', color: 'text-emerald-400' },
                            { label: 'Validators', value: '2 / 3', color: 'text-slate-300' },
                            { label: 'Agreement', value: '100%', color: 'text-emerald-400' },
                        ].map(({ label, value, color }) => (
                            <div key={label} className="flex justify-between items-center">
                                <span className="text-slate-500 text-xs">{label}</span>
                                <span className={`text-xs font-bold ${color}`}>{value}</span>
                            </div>
                        ))}
                    </div>

                    {/* Navigation */}
                    <div className="flex gap-2">
                        <button
                            onClick={() => setTaskIdx(i => Math.max(0, i - 1))}
                            className="btn-secondary flex-1 justify-center py-2.5"
                            disabled={taskIdx === 0}
                        >
                            <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => setTaskIdx(i => Math.min(TASKS.length - 1, i + 1))}
                            className="btn-secondary flex-1 justify-center py-2.5"
                        >
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>

                    {/* Streak */}
                    <div className="card p-4 flex items-center gap-3">
                        <div className="text-2xl">🔥</div>
                        <div>
                            <p className="text-white text-sm font-bold">7-Day Streak!</p>
                            <p className="text-slate-500 text-xs">Keep going for a bonus</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
