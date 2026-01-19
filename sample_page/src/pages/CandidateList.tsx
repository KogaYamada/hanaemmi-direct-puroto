import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { candidates, getAnonymousName, getAnonymousLocation } from '@/data/candidates'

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
                <div className="mb-8 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl">
                    <p className="text-sm text-blue-800 dark:text-blue-200">
                        👋 求職者のプライバシー保護のため、氏名・詳細住所は応募後に開示されます。
                    </p>
                </div>

                {/* Candidate Cards */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {candidates.map((candidate) => (
                        <Card key={candidate.id} className="border-0 shadow-lg hover:shadow-xl transition-shadow overflow-hidden group">
                            <CardHeader className="bg-gradient-to-r from-slate-100 to-slate-50 dark:from-slate-800 dark:to-slate-700 pb-3">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <CardTitle className="text-lg text-slate-900 dark:text-white">
                                            {getAnonymousName(candidate)}
                                        </CardTitle>
                                        <p className="text-sm text-slate-500 mt-1">
                                            {candidate.age}歳 / {candidate.gender}
                                        </p>
                                    </div>
                                    <Badge className="text-xs" variant="outline">
                                        {candidate.id}
                                    </Badge>
                                </div>
                            </CardHeader>
                            <CardContent className="p-4 space-y-4">
                                {/* Location & Disability */}
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2 text-sm">
                                        <span className="text-slate-400">📍</span>
                                        <span className="text-slate-600 dark:text-slate-300">{getAnonymousLocation(candidate)}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm">
                                        <span className="text-slate-400">🏥</span>
                                        <Badge className="bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300 text-xs">
                                            {candidate.disabilityType}
                                        </Badge>
                                    </div>
                                </div>

                                {/* Desired Jobs */}
                                <div>
                                    <p className="text-xs text-slate-500 mb-2">希望業務</p>
                                    <div className="flex flex-wrap gap-1">
                                        {candidate.desiredJobs.slice(0, 3).map((job, i) => (
                                            <Badge key={i} variant="secondary" className="text-xs bg-slate-100 dark:bg-slate-700">
                                                {job}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>

                                {/* Stats */}
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="p-2 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg text-center">
                                        <div className="text-lg font-bold text-emerald-600">{candidate.attendanceRate}%</div>
                                        <div className="text-xs text-slate-500">出勤率</div>
                                    </div>
                                    <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-center">
                                        <div className="text-lg font-bold text-blue-600">{candidate.avgWorkHours}h</div>
                                        <div className="text-xs text-slate-500">平均/日</div>
                                    </div>
                                </div>

                                {/* Top Skills */}
                                <div>
                                    <p className="text-xs text-slate-500 mb-2">主なスキル</p>
                                    <div className="space-y-2">
                                        {candidate.skills.slice(0, 2).map((skill, i) => (
                                            <div key={i} className="flex items-center gap-2">
                                                <span className="text-xs text-slate-600 dark:text-slate-300 flex-1 truncate">{skill.name}</span>
                                                <div className="flex gap-0.5">
                                                    {Array.from({ length: 5 }).map((_, j) => (
                                                        <span key={j} className={j < skill.level ? 'text-yellow-500' : 'text-slate-200'}>★</span>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Action Button */}
                                <Link to={`/candidate/${candidate.id}`}>
                                    <Button className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white group-hover:shadow-lg transition-all">
                                        詳細を見る
                                    </Button>
                                </Link>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* CTA */}
                <Card className="mt-8 border-0 shadow-lg bg-gradient-to-r from-slate-800 to-slate-900 text-white overflow-hidden">
                    <CardContent className="p-8 text-center">
                        <h3 className="text-xl font-bold mb-2">求人を掲載しませんか？</h3>
                        <p className="text-slate-300 mb-4">障害者雇用に積極的な企業様を募集しています</p>
                        <Button variant="outline" className="border-white text-white hover:bg-white hover:text-slate-900">
                            お問い合わせ
                        </Button>
                    </CardContent>
                </Card>
            </main>
        </div>
    )
}
