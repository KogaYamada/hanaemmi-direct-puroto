import { Link } from 'react-router-dom'
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { candidates, getAnonymousName, getAnonymousLocation } from '@/data/candidates'
import { MapPin, Briefcase, FileText, User } from 'lucide-react'

export default function CandidateList() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
            {/* Header */}
            <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-700 sticky top-0 z-50">
                <div className="max-w-6xl mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                                <span className="text-white font-bold text-lg">R</span>
                            </div>
                            <div>
                                <h1 className="text-xl font-bold text-slate-900 dark:text-white">ラクコ人材紹介サービス</h1>
                                <p className="text-xs text-slate-500">求職者一覧</p>
                            </div>
                        </div>
                        <Badge variant="outline" className="border-emerald-500 text-emerald-600">
                            {candidates.length}名の候補者
                        </Badge>
                    </div>
                </div>
            </header>

            <main className="max-w-6xl mx-auto px-6 py-8">
                {/* Info Banner */}
                <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl">
                    <p className="text-sm text-blue-800 dark:text-blue-200 flex items-center gap-2">
                        <span className="text-lg">👋</span>
                        求職者のプライバシー保護のため、氏名・詳細住所は応募後に開示されます。
                    </p>
                </div>

                {/* Candidate Cards Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {candidates.map((candidate) => (
                        <Card key={candidate.id} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 group overflow-hidden flex flex-col">
                            {/* Card Header: Low/Mid Priority Info */}
                            <div className="px-5 py-3 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-700/50 flex justify-between items-center">
                                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                                    <User className="w-4 h-4 text-slate-400" />
                                    <span className="font-bold text-lg">{getAnonymousName(candidate)}</span>
                                    <span className="text-xs text-slate-400 ml-1">
                                        ({candidate.age}歳 / {candidate.gender})
                                    </span>
                                </div>
                                <span className="text-[10px] text-slate-300 dark:text-slate-600 font-mono">
                                    {candidate.id}
                                </span>
                            </div>

                            <CardContent className="p-5 space-y-5 flex-1 flex flex-col">
                                {/* High Priority: Disability Type & Location */}
                                <div className="space-y-2">
                                    <div className="flex justify-between items-start">
                                        <Badge className={`text-sm px-3 py-1 ${candidate.disabilityType === '精神障害' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-200 hover:bg-purple-200' :
                                                candidate.disabilityType === '発達障害' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-200 hover:bg-amber-200' :
                                                    'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-200 hover:bg-emerald-200'
                                            }`}>
                                            {candidate.disabilityType}
                                        </Badge>
                                        <div className="flex items-center gap-1 text-xs text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full dark:bg-emerald-900/20">
                                            <span>出勤率</span>
                                            <span className="font-bold text-lg">{candidate.attendanceRate}%</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-300">
                                        <MapPin className="w-4 h-4 text-slate-400" />
                                        {getAnonymousLocation(candidate)}
                                    </div>
                                </div>

                                {/* High Priority: Desired Jobs */}
                                <div>
                                    <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                                        <Briefcase className="w-3 h-3" /> 希望業務
                                    </p>
                                    <div className="flex flex-wrap gap-1.5">
                                        {candidate.desiredJobs.slice(0, 3).map((job, i) => (
                                            <Badge key={i} variant="secondary" className="font-medium bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-200">
                                                {job}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>

                                {/* Option: Work Hours & Skills */}
                                {(candidate.avgWorkHours || (candidate.skills && candidate.skills.length > 0)) && (
                                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-3">
                                        {/* Work Hours (Option) */}
                                        {candidate.avgWorkHours && (
                                            <div className="flex justify-between items-center text-sm">
                                                <span className="text-slate-500 text-xs">平均作業時間/日</span>
                                                <span className="font-semibold text-slate-700 dark:text-slate-200">{candidate.avgWorkHours}h</span>
                                            </div>
                                        )}

                                        {/* Skills (Option) */}
                                        {candidate.skills && candidate.skills.length > 0 && (
                                            <div>
                                                <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                                                    <FileText className="w-3 h-3" /> 主なスキル
                                                </p>
                                                <div className="space-y-1.5">
                                                    {candidate.skills.slice(0, 2).map((skill, i) => (
                                                        <div key={i} className="flex justify-between items-center text-xs">
                                                            <span className="text-slate-600 dark:text-slate-300 truncate pr-2 max-w-[140px]">{skill.name}</span>
                                                            <div className="flex gap-0.5" aria-label={`Skill level ${skill.level} out of 5`}>
                                                                {Array.from({ length: 5 }).map((_, j) => (
                                                                    <div key={j} className={`w-1.5 h-1.5 rounded-full ${j < skill.level ? 'bg-indigo-400' : 'bg-slate-200 dark:bg-slate-700'}`} />
                                                                ))}
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                )}

                                <div className="mt-auto pt-4">
                                    <Link to={`/candidate/${candidate.id}`}>
                                        <Button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-md hover:shadow-lg transition-all group-hover:translate-y-[-2px]">
                                            詳細を見る
                                        </Button>
                                    </Link>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* CTA Layout */}
                <div className="mt-12">
                    <Card className="border-0 shadow-xl bg-gradient-to-br from-slate-800 to-slate-900 text-white overflow-hidden relative">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none"></div>
                        <CardContent className="p-10 text-center relative z-10">
                            <h3 className="text-2xl font-bold mb-3">求人を掲載しませんか？</h3>
                            <p className="text-slate-300 mb-6 text-lg">障害者雇用に積極的な企業様を募集しています</p>
                            <Button size="lg" variant="outline" className="border-white/50 text-white hover:bg-white hover:text-slate-900 px-8">
                                お問い合わせ
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </main>
        </div>
    )
}
