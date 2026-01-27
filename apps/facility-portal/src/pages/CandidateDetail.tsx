import { useParams, Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { candidates } from '@/data/candidates'
import { getScoutsByCandidateId } from '@/data/scoutMock'
import { SelectionStatusCard } from '@/components/SelectionStatusCard'
import {
    ArrowLeft, Edit, MapPin, Briefcase, Clock, Heart,
    CheckCircle2, AlertTriangle, FileText, Star, User
} from 'lucide-react'

export default function CandidateDetail() {
    const { id } = useParams<{ id: string }>()
    const candidate = candidates.find(c => c.id === id)

    // スカウト情報の取得（閲覧のみ）
    const scoutList = id ? getScoutsByCandidateId(id) : []

    if (!candidate) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-slate-700 mb-4">求職者が見つかりません</h2>
                    <Link to="/">
                        <Button variant="link">一覧に戻る</Button>
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                    <Link to="/">
                        <Button variant="ghost" size="icon" className="rounded-full">
                            <ArrowLeft className="w-5 h-5" />
                        </Button>
                    </Link>
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800">
                            {candidate.lastName} {candidate.firstName}
                        </h2>
                        <p className="text-slate-500 text-sm">
                            {candidate.id} | {candidate.age}歳 / {candidate.gender}
                        </p>
                    </div>
                </div>
                <Link to={`/candidates/${id}/edit`}>
                    <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
                        <Edit className="w-4 h-4" /> 編集する
                    </Button>
                </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Basic Info */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-base flex items-center gap-2">
                                <FileText className="w-4 h-4 text-slate-500" /> 基本情報
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <div className="text-xs text-slate-500 mb-1">住所</div>
                                    <div className="flex items-center gap-1 text-sm">
                                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                                        {candidate.prefecture} {candidate.city}
                                    </div>
                                </div>
                                <div>
                                    <div className="text-xs text-slate-500 mb-1">障害種別・等級</div>
                                    <Badge variant="secondary" className="text-xs">
                                        {candidate.disabilityType} / {candidate.disabilityGrade}
                                    </Badge>
                                </div>
                            </div>
                            <Separator />
                            <div>
                                <div className="text-xs text-slate-500 mb-2">保有資格</div>
                                <div className="flex flex-wrap gap-2">
                                    {candidate.certifications?.length > 0 ? (
                                        candidate.certifications.map((cert, i) => (
                                            <Badge key={i} variant="outline" className="text-xs">{cert}</Badge>
                                        ))
                                    ) : (
                                        <span className="text-slate-400 text-sm">なし</span>
                                    )}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Career History */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-base flex items-center gap-2">
                                <Briefcase className="w-4 h-4 text-slate-500" /> 職務経歴
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="relative border-l-2 border-slate-200 ml-2 space-y-4 pb-2">
                                {candidate.careerHistory.map((history, i) => (
                                    <div key={i} className="pl-5 relative">
                                        <div className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 border-white ${history.isCurrent ? 'bg-emerald-500' : 'bg-slate-300'
                                            }`} />
                                        <div className="text-xs text-slate-500">{history.period}</div>
                                        <div className="text-sm font-medium">{history.content}</div>
                                        {history.note && <div className="text-xs text-slate-400">{history.note}</div>}
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Strengths & Weaknesses */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-base flex items-center gap-2">
                                <Star className="w-4 h-4 text-amber-500" /> 強み・課題
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <div className="text-xs text-slate-500 mb-2 flex items-center gap-1">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> 得意なこと
                                </div>
                                <ul className="space-y-1">
                                    {candidate.strengths.map((s, i) => (
                                        <li key={i} className="text-sm bg-emerald-50 p-2 rounded">• {s}</li>
                                    ))}
                                </ul>
                            </div>
                            <div>
                                <div className="text-xs text-slate-500 mb-2 flex items-center gap-1">
                                    <AlertTriangle className="w-3.5 h-3.5 text-amber-500" /> 苦手なこと
                                </div>
                                <ul className="space-y-1">
                                    {candidate.weaknesses.map((w, i) => (
                                        <li key={i} className="text-sm bg-amber-50 p-2 rounded">• {w}</li>
                                    ))}
                                </ul>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Staff Comment */}
                    <Card className="bg-gradient-to-br from-indigo-50/50 to-purple-50/50">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-base flex items-center gap-2">
                                <User className="w-4 h-4 text-indigo-500" /> スタッフ推薦コメント
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                                {candidate.staffComment}
                            </p>
                            <div className="mt-4 text-xs text-slate-500 text-right">
                                {candidate.staffName} / {candidate.staffTitle} - {candidate.facilityName}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Work Status */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-base flex items-center gap-2">
                                <Clock className="w-4 h-4 text-slate-500" /> 就労状況
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="text-center p-4 bg-slate-50 rounded-lg">
                                <div className="text-xs text-slate-500 mb-1">出勤率</div>
                                <div className="text-3xl font-bold text-emerald-600">{candidate.attendanceRate}%</div>
                            </div>
                            {candidate.avgWorkHours && (
                                <div className="text-center p-4 bg-slate-50 rounded-lg">
                                    <div className="text-xs text-slate-500 mb-1">平均作業時間</div>
                                    <div className="text-2xl font-bold text-blue-600">{candidate.avgWorkHours}h/日</div>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Desired Conditions */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-base flex items-center gap-2">
                                <Heart className="w-4 h-4 text-pink-400" /> 希望条件
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3 text-sm">
                            <div>
                                <div className="text-xs text-slate-400">希望職種</div>
                                <div className="font-medium">{candidate.desiredJobs.join(' / ')}</div>
                            </div>
                            <div>
                                <div className="text-xs text-slate-400">希望時間</div>
                                <div className="font-medium">{candidate.desiredHours}</div>
                            </div>
                            <div>
                                <div className="text-xs text-slate-400">希望賃金</div>
                                <div className="font-medium">{candidate.desiredWage}</div>
                            </div>
                            <div>
                                <div className="text-xs text-slate-400">通勤条件</div>
                                <div className="font-medium">{candidate.commute}</div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Accommodations */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-base">配慮事項</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-2">
                                {candidate.accommodations.map((a, i) => (
                                    <li key={i} className="text-sm bg-blue-50 text-blue-800 px-3 py-2 rounded-lg">
                                        {a}
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Selection Status Dashboard - スカウト状況 */}
            {scoutList.length > 0 && (
                <div className="mt-8 space-y-4">
                    <h3 className="text-lg font-semibold text-slate-700 flex items-center gap-2">
                        📨 スカウト状況
                    </h3>
                    {scoutList.map(scout => (
                        <SelectionStatusCard
                            key={scout.id}
                            scout={scout}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}
