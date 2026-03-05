import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
    ChevronLeft, Plus, Trash2, ChevronDown, ChevronRight,
    FileText, Image, Hash, Shield, Users, Target, Zap,
    Info, CheckCircle, ArrowRight
} from 'lucide-react'

const taskTypes = [
    { id: 'text', icon: FileText, label: 'Text / NLP', desc: 'Sentiment, classification, entity tagging' },
    { id: 'image', icon: Image, label: 'Image / Vision', desc: 'Bounding boxes, classification, defect detection' },
    { id: 'numeric', icon: Hash, label: 'Numeric / Tabular', desc: 'Outlier detection, value validation, range checks' },
]

const steps = ['Details', 'Schema', 'Quality', 'Review']

export default function ProjectCreatePage() {
    const [step, setStep] = useState(0)
    const [form, setForm] = useState({
        name: '', description: '', taskType: 'text', redundancy: 3, autoValidate: true, goldSetPct: 5,
        labels: ['Positive', 'Negative', 'Neutral'],
        newLabel: ''
    })

    const handleChange = (k, v) => setForm(f => ({ ...f, [k]: v }))

    const addLabel = () => {
        if (form.newLabel.trim()) {
            handleChange('labels', [...form.labels, form.newLabel.trim()])
            handleChange('newLabel', '')
        }
    }

    const removeLabel = idx => handleChange('labels', form.labels.filter((_, i) => i !== idx))

    return (
        <div className="max-w-2xl mx-auto animate-fade-in">
            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
                <Link to="/app/projects" className="btn-ghost p-2">
                    <ChevronLeft className="w-4 h-4" />
                </Link>
                <div>
                    <h1 className="text-xl font-black text-white">Create New Project</h1>
                    <p className="text-slate-400 text-xs mt-0.5">Define your dataset schema and validation rules</p>
                </div>
            </div>

            {/* Step indicators */}
            <div className="flex items-center gap-2 mb-7">
                {steps.map((s, i) => (
                    <div key={s} className="flex items-center gap-2 flex-1 last:flex-none">
                        <div className={`flex items-center gap-1.5 ${i <= step ? 'text-white' : 'text-slate-600'}`}>
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 transition-all ${i < step ? 'bg-emerald-500' : i === step ? 'bg-brand-600 shadow-glow-sm' : 'bg-white/5 border border-white/10'}`}>
                                {i < step ? <CheckCircle className="w-3.5 h-3.5 text-white" /> : i + 1}
                            </div>
                            <span className="text-xs font-medium hidden sm:block">{s}</span>
                        </div>
                        {i < steps.length - 1 && (
                            <div className={`flex-1 h-px transition-all ${i < step ? 'bg-emerald-500/50' : 'bg-white/5'}`} />
                        )}
                    </div>
                ))}
            </div>

            {/* Step content */}
            <div className="card p-6 space-y-5">
                {step === 0 && (
                    <>
                        <h2 className="text-white font-bold">Project Details</h2>
                        <div>
                            <label className="label">Project Name</label>
                            <input value={form.name} onChange={e => handleChange('name', e.target.value)} className="input-field" placeholder="e.g. Medical Image Classification v2" />
                        </div>
                        <div>
                            <label className="label">Description</label>
                            <textarea value={form.description} onChange={e => handleChange('description', e.target.value)} className="input-field min-h-[80px] resize-none" placeholder="Describe what verifiers will be doing..." />
                        </div>
                        <div>
                            <label className="label">Task Type</label>
                            <div className="grid gap-2">
                                {taskTypes.map(({ id, icon: Icon, label, desc }) => (
                                    <label key={id} className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${form.taskType === id ? 'border-brand-500 bg-brand-500/10' : 'border-white/10 hover:border-white/20 bg-white/2'}`}>
                                        <input type="radio" value={id} checked={form.taskType === id} onChange={() => handleChange('taskType', id)} className="hidden" />
                                        <div className="w-8 h-8 rounded-lg bg-brand-500/10 flex items-center justify-center flex-shrink-0">
                                            <Icon className="w-4 h-4 text-brand-400" />
                                        </div>
                                        <div>
                                            <p className="text-white text-sm font-semibold">{label}</p>
                                            <p className="text-slate-500 text-xs">{desc}</p>
                                        </div>
                                        {form.taskType === id && <CheckCircle className="w-4 h-4 text-brand-400 ml-auto" />}
                                    </label>
                                ))}
                            </div>
                        </div>
                    </>
                )}

                {step === 1 && (
                    <>
                        <h2 className="text-white font-bold">Schema Builder</h2>
                        <p className="text-slate-400 text-xs">Define the valid labels / answer options for your validation tasks.</p>

                        <div>
                            <label className="label">Answer Labels</label>
                            <div className="flex flex-wrap gap-2 mb-3 min-h-[36px] p-2 rounded-xl border border-white/10 bg-white/3">
                                {form.labels.map((l, i) => (
                                    <span key={i} className="flex items-center gap-1 bg-brand-500/20 text-brand-300 text-xs px-2.5 py-1 rounded-full border border-brand-500/20">
                                        {l}
                                        <button onClick={() => removeLabel(i)} className="hover:text-white ml-0.5">
                                            <Trash2 className="w-2.5 h-2.5" />
                                        </button>
                                    </span>
                                ))}
                            </div>
                            <div className="flex gap-2">
                                <input
                                    value={form.newLabel}
                                    onChange={e => handleChange('newLabel', e.target.value)}
                                    onKeyDown={e => e.key === 'Enter' && addLabel()}
                                    placeholder="Add a label (press Enter)"
                                    className="input-field flex-1"
                                />
                                <button onClick={addLabel} className="btn-secondary px-3 py-2.5">
                                    <Plus className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        <div className="p-3 rounded-xl bg-brand-500/5 border border-brand-500/20">
                            <p className="text-xs text-brand-300 flex items-start gap-1.5">
                                <Info className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                                Labels define what answer options verifiers will see. For image tasks, these become bounding-box class names.
                            </p>
                        </div>
                    </>
                )}

                {step === 2 && (
                    <>
                        <h2 className="text-white font-bold">Quality Settings</h2>

                        <div>
                            <label className="label">Redundancy Level (verifiers per task)</label>
                            <div className="flex items-center gap-3">
                                <input
                                    type="range" min={1} max={7} value={form.redundancy}
                                    onChange={e => handleChange('redundancy', Number(e.target.value))}
                                    className="flex-1 accent-indigo-500" style={{ accentColor: '#6366f1' }}
                                />
                                <span className="text-white font-bold text-lg w-8 text-center">{form.redundancy}</span>
                            </div>
                            <p className="text-slate-500 text-xs mt-1">Higher = more accurate but slower. Recommended: 3 for standard, 5 for medical/legal.</p>
                        </div>

                        <div>
                            <label className="label">Gold Set Percentage</label>
                            <div className="flex items-center gap-3">
                                <input
                                    type="range" min={0} max={20} value={form.goldSetPct}
                                    onChange={e => handleChange('goldSetPct', Number(e.target.value))}
                                    className="flex-1 accent-indigo-500" style={{ accentColor: '#6366f1' }}
                                />
                                <span className="text-white font-bold text-lg w-10 text-center">{form.goldSetPct}%</span>
                            </div>
                            <p className="text-slate-500 text-xs mt-1">Hidden reference tasks to catch inattentive verifiers.</p>
                        </div>

                        <div className="flex items-center justify-between p-4 rounded-xl border border-white/10 bg-white/2">
                            <div>
                                <p className="text-white text-sm font-semibold">AI Auto-Validation</p>
                                <p className="text-slate-500 text-xs">Auto-validate tasks where AI confidence &gt; 95%</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" checked={form.autoValidate} onChange={e => handleChange('autoValidate', e.target.checked)} className="sr-only peer" />
                                <div className="w-10 h-5 bg-slate-700 rounded-full peer peer-checked:after:translate-x-full peer-checked:bg-brand-600 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all" />
                            </label>
                        </div>
                    </>
                )}

                {step === 3 && (
                    <>
                        <h2 className="text-white font-bold">Review & Launch</h2>
                        <div className="space-y-3">
                            {[
                                { label: 'Project Name', value: form.name || '(unnamed)' },
                                { label: 'Task Type', value: taskTypes.find(t => t.id === form.taskType)?.label },
                                { label: 'Labels', value: form.labels.join(', ') },
                                { label: 'Redundancy', value: `${form.redundancy} verifiers per task` },
                                { label: 'Gold Set', value: `${form.goldSetPct}% of tasks` },
                                { label: 'AI Auto-Validation', value: form.autoValidate ? 'Enabled (>95% confidence)' : 'Disabled' },
                            ].map(({ label, value }) => (
                                <div key={label} className="flex justify-between items-start gap-3 py-2 border-b border-white/5 last:border-0">
                                    <span className="text-slate-400 text-xs">{label}</span>
                                    <span className="text-white text-xs font-semibold text-right max-w-[60%]">{value}</span>
                                </div>
                            ))}
                        </div>

                        <div className="p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/20">
                            <p className="text-xs text-emerald-300 flex items-start gap-1.5">
                                <CheckCircle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                                Everything looks good! Click "Launch Project" to go live.
                            </p>
                        </div>
                    </>
                )}
            </div>

            {/* Navigation */}
            <div className="flex justify-between mt-4">
                <button
                    onClick={() => setStep(s => Math.max(0, s - 1))}
                    disabled={step === 0}
                    className="btn-secondary py-2.5 disabled:opacity-30"
                >
                    <ChevronLeft className="w-4 h-4" /> Back
                </button>

                {step < steps.length - 1 ? (
                    <button onClick={() => setStep(s => s + 1)} className="btn-primary py-2.5">
                        Next <ChevronRight className="w-4 h-4" />
                    </button>
                ) : (
                    <Link to="/app/projects" className="btn-primary py-2.5">
                        <Zap className="w-4 h-4" /> Launch Project
                    </Link>
                )}
            </div>
        </div>
    )
}
