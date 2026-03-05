import { useState } from 'react'
import {
    Trophy, Medal, Crown, Zap, TrendingUp, Star,
    ChevronUp, ChevronDown, Minus, Users, Filter
} from 'lucide-react'

const users = [
    { rank: 1, name: 'Maya Rodriguez', avatar: 'MR', points: 48920, accuracy: 99.2, tasks: 3241, badges: 18, level: 25, delta: 0, streak: 15 },
    { rank: 2, name: 'James Wei', avatar: 'JW', points: 41750, accuracy: 98.7, tasks: 2890, badges: 14, level: 22, delta: 1, streak: 9 },
    { rank: 3, name: 'Sophie Müller', avatar: 'SM', points: 39100, accuracy: 97.9, tasks: 2654, badges: 12, level: 20, delta: -1, streak: 21 },
    { rank: 4, name: 'Raj Patel', avatar: 'RP', points: 35480, accuracy: 98.1, tasks: 2412, badges: 11, level: 19, delta: 2, streak: 6 },
    { rank: 5, name: 'Chen Liu', avatar: 'CL', points: 32890, accuracy: 97.4, tasks: 2200, badges: 10, level: 18, delta: -1, streak: 3 },
    { rank: 6, name: 'Amara Osei', avatar: 'AO', points: 28340, accuracy: 96.8, tasks: 1987, badges: 9, level: 17, delta: 0, streak: 12 },
    { rank: 7, name: 'Usman Ali', avatar: 'UA', points: 24500, accuracy: 97.4, tasks: 1750, badges: 7, level: 12, delta: 3, streak: 7, isMe: true },
    { rank: 8, name: 'Elena Vasquez', avatar: 'EV', points: 21920, accuracy: 95.3, tasks: 1520, badges: 6, level: 11, delta: 0, streak: 2 },
    { rank: 9, name: 'Noah Fischer', avatar: 'NF', points: 19870, accuracy: 94.9, tasks: 1340, badges: 5, level: 10, delta: -2, streak: 0 },
    { rank: 10, name: 'Yuna Park', avatar: 'YP', points: 17600, accuracy: 96.1, tasks: 1180, badges: 5, level: 9, delta: 1, streak: 4 },
]

const rankConfig = {
    1: { icon: Crown, color: 'text-amber-400 bg-amber-400/10', label: '1st' },
    2: { icon: Medal, color: 'text-slate-300 bg-slate-300/10', label: '2nd' },
    3: { icon: Medal, color: 'text-orange-400 bg-orange-400/10', label: '3rd' },
}

function RankDelta({ delta }) {
    if (delta === 0) return <Minus className="w-3 h-3 text-slate-600" />
    if (delta > 0) return <div className="flex items-center gap-0.5 text-emerald-400"><ChevronUp className="w-3 h-3" /><span className="text-[10px] font-bold">{delta}</span></div>
    return <div className="flex items-center gap-0.5 text-rose-400"><ChevronDown className="w-3 h-3" /><span className="text-[10px] font-bold">{Math.abs(delta)}</span></div>
}

export default function LeaderboardPage() {
    const [period, setPeriod] = useState('week')
    const me = users.find(u => u.isMe)

    return (
        <div className="max-w-4xl mx-auto space-y-5 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-black text-white flex items-center gap-2">
                        <Trophy className="w-6 h-6 text-amber-400" /> Leaderboard
                    </h1>
                    <p className="text-slate-400 text-sm mt-0.5">The top contributors powering DataVerify Hub</p>
                </div>
                <div className="flex gap-1.5 bg-white/5 p-1 rounded-xl border border-white/5">
                    {['day', 'week', 'month', 'all'].map(p => (
                        <button
                            key={p}
                            onClick={() => setPeriod(p)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${period === p ? 'bg-brand-600 text-white shadow-glow-sm' : 'text-slate-400 hover:text-white'}`}
                        >
                            {p === 'all' ? 'All Time' : `This ${p.charAt(0).toUpperCase() + p.slice(1)}`}
                        </button>
                    ))}
                </div>
            </div>

            {/* Top 3 podium */}
            <div className="grid grid-cols-3 gap-3">
                {[users[1], users[0], users[2]].map((u, i) => {
                    const podiumOrder = [2, 1, 3]
                    const rank = podiumOrder[i]
                    const heights = ['h-24', 'h-32', 'h-20']
                    const cfg = rankConfig[rank]
                    const RankIcon = cfg.icon
                    return (
                        <div key={u.rank} className={`card p-4 flex flex-col items-center justify-end ${heights[i]} relative`}>
                            <div className={`absolute -top-3 left-1/2 -translate-x-1/2 w-7 h-7 rounded-full ${cfg.color} flex items-center justify-center`}>
                                <RankIcon className="w-4 h-4" />
                            </div>
                            <div className={`w-10 h-10 rounded-full bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center text-white text-xs font-bold mb-2 ${rank === 1 ? 'ring-2 ring-amber-400/50' : ''}`}>
                                {u.avatar}
                            </div>
                            <p className="text-white text-[11px] font-bold text-center leading-tight line-clamp-1">{u.name.split(' ')[0]}</p>
                            <p className="gradient-text text-xs font-black">{u.points.toLocaleString()}</p>
                            <p className="text-slate-600 text-[10px]">Lv. {u.level}</p>
                        </div>
                    )
                })}
            </div>

            {/* My rank highlight */}
            <div className="card p-4 border-brand-500/30 bg-brand-500/5 flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center text-white text-xs font-bold">UA</div>
                    <div>
                        <p className="text-white text-sm font-bold">Your Ranking</p>
                        <p className="text-slate-500 text-xs">Usman Ali</p>
                    </div>
                </div>
                <div className="flex-1" />
                <div className="flex items-center gap-4 flex-wrap">
                    <div className="text-center">
                        <p className="text-white font-black text-lg">#{me?.rank}</p>
                        <p className="text-slate-500 text-[10px]">Rank</p>
                    </div>
                    <div className="text-center">
                        <p className="gradient-text font-black text-lg">{me?.points.toLocaleString()}</p>
                        <p className="text-slate-500 text-[10px]">Points</p>
                    </div>
                    <div className="text-center">
                        <p className="text-amber-300 font-black text-lg">{me?.accuracy}%</p>
                        <p className="text-slate-500 text-[10px]">Accuracy</p>
                    </div>
                    <div className="flex items-center gap-1.5 bg-rose-500/10 border border-rose-500/20 px-3 py-1.5 rounded-full">
                        <span className="text-base">🔥</span>
                        <span className="text-rose-300 text-xs font-bold">{me?.streak}-day streak</span>
                    </div>
                </div>
            </div>

            {/* Full table */}
            <div className="card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm min-w-[600px]">
                        <thead>
                            <tr className="border-b border-white/5 bg-white/2">
                                {['Rank', 'Contributor', 'Points', 'Accuracy', 'Tasks Done', 'Badges', 'Streak'].map(h => (
                                    <th key={h} className="px-4 py-3 text-left text-xs text-slate-500 font-semibold uppercase tracking-wider">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(u => {
                                const cfg = rankConfig[u.rank]
                                return (
                                    <tr key={u.rank} className={`border-b border-white/3 transition-colors ${u.isMe ? 'bg-brand-500/5' : 'hover:bg-white/2'}`}>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-1.5">
                                                {cfg ? (
                                                    <div className={`w-6 h-6 rounded-full ${cfg.color} flex items-center justify-center`}>
                                                        <cfg.icon className="w-3.5 h-3.5" />
                                                    </div>
                                                ) : (
                                                    <span className="text-slate-500 font-mono text-xs w-6 text-center">#{u.rank}</span>
                                                )}
                                                <RankDelta delta={u.delta} />
                                            </div>
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-2.5">
                                                <div className={`w-7 h-7 rounded-full bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0 ${u.isMe ? 'ring-1 ring-brand-400' : ''}`}>
                                                    {u.avatar}
                                                </div>
                                                <div>
                                                    <p className={`text-xs font-semibold ${u.isMe ? 'text-brand-300' : 'text-white'}`}>
                                                        {u.name} {u.isMe && <span className="text-slate-500">(You)</span>}
                                                    </p>
                                                    <p className="text-slate-600 text-[10px]">Level {u.level}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className="gradient-text text-xs font-black">{u.points.toLocaleString()}</span>
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className={`text-xs font-semibold ${u.accuracy >= 98 ? 'text-emerald-400' : u.accuracy >= 95 ? 'text-amber-400' : 'text-slate-400'}`}>
                                                {u.accuracy}%
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-slate-300 text-xs font-medium">{u.tasks.toLocaleString()}</td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-1">
                                                <Star className="w-3 h-3 text-amber-400" />
                                                <span className="text-xs text-slate-300">{u.badges}</span>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3">
                                            {u.streak > 0 ? (
                                                <div className="flex items-center gap-1">
                                                    <span className="text-sm">🔥</span>
                                                    <span className="text-xs text-rose-300 font-semibold">{u.streak}d</span>
                                                </div>
                                            ) : (
                                                <span className="text-slate-600 text-xs">—</span>
                                            )}
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
