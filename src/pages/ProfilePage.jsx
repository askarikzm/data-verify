import { useState } from 'react'
import {
    User, Mail, Shield, Bell, Zap, Star, Award, TrendingUp,
    Edit2, Camera, CheckCircle, Clock, Globe, Lock, Save
} from 'lucide-react'

const badges = [
    { name: 'Data Cleaner', emoji: '🧹', desc: 'Validated 500+ text items', earned: true },
    { name: 'Image Ninja', emoji: '🥷', desc: 'Validated 200+ image tasks', earned: true },
    { name: 'First Responder', emoji: '⚡', desc: 'First 10 people to join', earned: true },
    { name: '7-Day Streak', emoji: '🔥', desc: '7 consecutive active days', earned: true },
    { name: 'Accurate 100', emoji: '🎯', desc: '100% accuracy for 50 tasks', earned: true },
    { name: 'Conflict Solver', emoji: '⚖️', desc: 'Resolved 10 audit conflicts', earned: false },
    { name: 'Gold Standard', emoji: '🏆', desc: 'Passed 50 gold-set checks', earned: false },
    { name: 'Night Owl', emoji: '🦉', desc: 'Completed 100 midnight tasks', earned: false },
]

const historyData = [
    { date: 'Today', tasks: 18, pts: 810, accuracy: '98.1%' },
    { date: 'Yesterday', tasks: 24, pts: 1080, accuracy: '97.5%' },
    { date: 'Mon, Mar 3', tasks: 31, pts: 1395, accuracy: '98.8%' },
    { date: 'Sun, Mar 2', tasks: 12, pts: 540, accuracy: '96.2%' },
    { date: 'Sat, Mar 1', tasks: 35, pts: 1575, accuracy: '99.1%' },
]

export default function ProfilePage() {
    const [tab, setTab] = useState('overview')
    const [editing, setEditing] = useState(false)
    const tabs = ['overview', 'badges', 'history', 'settings']

    return (
        <div className="max-w-4xl mx-auto space-y-5 animate-fade-in">
            {/* Profile header */}
            <div className="card p-6">
                <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center">
                    <div className="relative flex-shrink-0">
                        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center text-white text-2xl font-black shadow-glow">
                            UA
                        </div>
                        <button className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-brand-600 border border-dark-900 flex items-center justify-center hover:bg-brand-500 transition-colors">
                            <Camera className="w-3 h-3 text-white" />
                        </button>
                    </div>

                    <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                            <h1 className="text-2xl font-black text-white">Usman Ali</h1>
                            <span className="badge badge-brand">Level 12</span>
                            <span className="badge badge-green text-[10px]">Senior Verifier</span>
                        </div>
                        <p className="text-slate-400 text-sm">@usman · Joined February 2025</p>
                        <p className="text-slate-300 text-sm mt-2 max-w-md">Data scientist passionate about AI-powered validation. Specializing in NLP and financial datasets.</p>
                    </div>

                    <button
                        onClick={() => setEditing(v => !v)}
                        className="btn-secondary text-xs py-2"
                    >
                        <Edit2 className="w-3.5 h-3.5" /> {editing ? 'Cancel' : 'Edit Profile'}
                    </button>
                </div>

                {/* Stats strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-5 pt-5 border-t border-white/5">
                    {[
                        { label: 'Reputation', value: '9,840', color: 'gradient-text' },
                        { label: 'Tasks Done', value: '1,750', color: 'text-white' },
                        { label: 'Accuracy Rate', value: '97.4%', color: 'text-emerald-400' },
                        { label: 'Badges Earned', value: '5 / 8', color: 'text-amber-400' },
                    ].map(({ label, value, color }) => (
                        <div key={label} className="text-center">
                            <div className={`text-xl font-black ${color}`}>{value}</div>
                            <div className="text-slate-500 text-xs mt-0.5">{label}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 bg-white/5 p-1 rounded-xl border border-white/5 overflow-x-auto scrollbar-hidden">
                {tabs.map(t => (
                    <button
                        key={t}
                        onClick={() => setTab(t)}
                        className={`flex-1 min-w-max px-4 py-2 rounded-lg text-xs font-semibold capitalize transition-all ${tab === t ? 'bg-brand-600 text-white shadow-glow-sm' : 'text-slate-400 hover:text-white'}`}
                    >
                        {t}
                    </button>
                ))}
            </div>

            {/* Tab content */}
            {tab === 'overview' && (
                <div className="grid sm:grid-cols-2 gap-4">
                    {/* Reputation progress */}
                    <div className="card p-5">
                        <h2 className="text-white font-bold text-sm mb-4 flex items-center gap-2">
                            <TrendingUp className="w-4 h-4 text-brand-400" /> Reputation Progress
                        </h2>
                        <div className="flex items-baseline gap-2 mb-2">
                            <span className="text-4xl font-black gradient-text">9,840</span>
                            <span className="text-slate-500 text-sm">/ 11,000 to Level 13</span>
                        </div>
                        <div className="progress-bar mb-2">
                            <div className="progress-fill" style={{ width: '78%' }} />
                        </div>
                        <p className="text-xs text-slate-500">1,160 pts to next level</p>

                        <div className="mt-4 space-y-2">
                            {[
                                { label: 'Base Accuracy Bonus', pts: '+124', color: 'text-emerald-400' },
                                { label: 'Streak Multiplier (×1.5)', pts: '+45', color: 'text-amber-400' },
                                { label: 'Difficulty Bonus', pts: '+18', color: 'text-brand-400' },
                            ].map(({ label, pts, color }) => (
                                <div key={label} className="flex justify-between items-center text-xs">
                                    <span className="text-slate-400">{label}</span>
                                    <span className={`font-bold ${color}`}>{pts}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Activity streak */}
                    <div className="card p-5">
                        <h2 className="text-white font-bold text-sm mb-4 flex items-center gap-2">
                            <Zap className="w-4 h-4 text-amber-400" /> Activity This Week
                        </h2>
                        <div className="flex items-center gap-2 mb-4">
                            <span className="text-3xl">🔥</span>
                            <div>
                                <p className="text-white font-black">7-Day Streak!</p>
                                <p className="text-slate-500 text-xs">Keep going for a 2× bonus tomorrow</p>
                            </div>
                        </div>
                        <div className="flex gap-1">
                            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, i) => (
                                <div key={d} className="flex-1 flex flex-col items-center gap-1">
                                    <div
                                        className={`w-full aspect-square rounded-md ${i < 7 ? 'bg-brand-500' : 'bg-white/5'} ${i === 6 ? 'ring-1 ring-brand-400' : ''}`}
                                        style={{ opacity: i < 7 ? 0.5 + i * 0.07 : 1 }}
                                    />
                                    <span className="text-[8px] text-slate-600">{d[0]}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Skill breakdown */}
                    <div className="card p-5 sm:col-span-2">
                        <h2 className="text-white font-bold text-sm mb-4 flex items-center gap-2">
                            <Star className="w-4 h-4 text-amber-400" /> Skill Profile
                        </h2>
                        <div className="grid sm:grid-cols-3 gap-4">
                            {[
                                { skill: 'Text / NLP', level: 94, tasks: 982, color: '#6366f1' },
                                { skill: 'Numeric / Finance', level: 78, tasks: 489, color: '#06b6d4' },
                                { skill: 'Image / Vision', level: 61, tasks: 279, color: '#a855f7' },
                            ].map(({ skill, level, tasks, color }) => (
                                <div key={skill} className="text-center">
                                    <div className="relative w-20 h-20 mx-auto mb-2">
                                        <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
                                            <circle cx="40" cy="40" r="32" fill="none" stroke="#1e293b" strokeWidth="8" />
                                            <circle
                                                cx="40" cy="40" r="32" fill="none"
                                                stroke={color} strokeWidth="8"
                                                strokeDasharray={`${2 * Math.PI * 32 * level / 100} ${2 * Math.PI * 32}`}
                                                strokeLinecap="round"
                                            />
                                        </svg>
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <span className="text-white text-sm font-black">{level}%</span>
                                        </div>
                                    </div>
                                    <p className="text-white text-xs font-semibold">{skill}</p>
                                    <p className="text-slate-500 text-[10px]">{tasks} tasks</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {tab === 'badges' && (
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {badges.map(({ name, emoji, desc, earned }) => (
                        <div key={name} className={`card p-4 text-center ${earned ? 'border-amber-500/20' : 'opacity-40'}`}>
                            <div className={`text-4xl mb-2 ${!earned && 'grayscale'}`}>{emoji}</div>
                            <p className="text-white text-xs font-bold mb-1">{name}</p>
                            <p className="text-slate-500 text-[10px]">{desc}</p>
                            {earned && <span className="badge-green badge text-[10px] mt-2 mx-auto w-fit">Earned</span>}
                        </div>
                    ))}
                </div>
            )}

            {tab === 'history' && (
                <div className="card overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm min-w-[420px]">
                            <thead>
                                <tr className="border-b border-white/5 bg-white/2">
                                    {['Date', 'Tasks', 'Points', 'Accuracy'].map(h => (
                                        <th key={h} className="px-4 py-3 text-left text-xs text-slate-500 font-semibold uppercase tracking-wider">{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {historyData.map(({ date, tasks, pts, accuracy }) => (
                                    <tr key={date} className="border-b border-white/3 hover:bg-white/2">
                                        <td className="px-4 py-3 text-slate-300 text-xs font-medium">{date}</td>
                                        <td className="px-4 py-3 text-white text-xs font-bold">{tasks}</td>
                                        <td className="px-4 py-3 text-emerald-400 text-xs font-bold">+{pts}</td>
                                        <td className="px-4 py-3 text-amber-400 text-xs font-bold">{accuracy}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {tab === 'settings' && (
                <div className="space-y-4">
                    {/* Account settings */}
                    <div className="card p-5">
                        <h2 className="text-white font-bold text-sm mb-4 flex items-center gap-2"><User className="w-4 h-4 text-brand-400" /> Account</h2>
                        <div className="space-y-3">
                            {[
                                { label: 'Full Name', value: 'Usman Ali', icon: User },
                                { label: 'Email', value: 'usman@example.com', icon: Mail },
                                { label: 'Username', value: '@usman', icon: Globe },
                            ].map(({ label, value, icon: Icon }) => (
                                <div key={label}>
                                    <label className="label">{label}</label>
                                    <div className="relative">
                                        <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                        <input defaultValue={value} className="input-field pl-10" />
                                    </div>
                                </div>
                            ))}
                            <button className="btn-primary text-xs py-2">
                                <Save className="w-3.5 h-3.5" /> Save Changes
                            </button>
                        </div>
                    </div>

                    {/* Notifications */}
                    <div className="card p-5">
                        <h2 className="text-white font-bold text-sm mb-4 flex items-center gap-2"><Bell className="w-4 h-4 text-brand-400" /> Notifications</h2>
                        <div className="space-y-3">
                            {[
                                { label: 'New task available', desc: 'Notify when tasks match your skills' },
                                { label: 'Conflict resolved', desc: 'Notify when your audit decisions are made' },
                                { label: 'Reputation milestones', desc: 'Level up and badge notifications' },
                                { label: 'Weekly digest', desc: 'Summary of your weekly performance' },
                            ].map(({ label, desc }, i) => (
                                <div key={label} className="flex items-center justify-between gap-3 py-1">
                                    <div>
                                        <p className="text-slate-300 text-xs font-semibold">{label}</p>
                                        <p className="text-slate-500 text-[10px]">{desc}</p>
                                    </div>
                                    <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                                        <input type="checkbox" defaultChecked={i < 3} className="sr-only peer" />
                                        <div className="w-9 h-5 bg-slate-700 peer-focus:ring-1 peer-focus:ring-brand-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:bg-brand-600 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all" />
                                    </label>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Security */}
                    <div className="card p-5">
                        <h2 className="text-white font-bold text-sm mb-4 flex items-center gap-2"><Lock className="w-4 h-4 text-brand-400" /> Security</h2>
                        <div className="grid sm:grid-cols-2 gap-3">
                            <button className="btn-secondary text-xs py-2 justify-center">Change Password</button>
                            <button className="btn-secondary text-xs py-2 justify-center">Enable 2FA</button>
                            <button className="btn-secondary text-xs py-2 justify-center text-amber-300 border-amber-500/30 hover:bg-amber-500/10">Download My Data</button>
                            <button className="btn-secondary text-xs py-2 justify-center text-rose-400 border-rose-500/30 hover:bg-rose-500/10">Delete Account</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
