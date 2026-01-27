import { useParams, Link } from 'react-router-dom'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { candidates, getAnonymousName, getAnonymousInitial, getAnonymousLocation, anonymizeCompanyName, anonymizeStaffComment, type Candidate } from '@/data/candidates'
import { MapPin, Briefcase, Clock, DollarSign, Train, FileText, CheckCircle2, AlertTriangle, Heart, User, Quote, Star, AlertCircle, ArrowLeft, Send, X } from 'lucide-react'
import { toast } from "sonner"
import { useState } from 'react'

export default function CandidateDetail() {
    const { id } = useParams<{ id: string }>()
    const candidate = candidates.find(c => c.id === id)

    // Detailed interaction state (Mock)
    const [isKept, setIsKept] = useState(false)
    const [isHidden, setIsHidden] = useState(false)
    const [isScouted, setIsScouted] = useState(false)

    if (!candidate) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-slate-700">求職者が見つかりません</h2>
                    <Link to="/">
                        <Button variant="link">一覧に戻る</Button>
                    </Link>
                </div>
            </div>
        )
    }

    const anonymousName = getAnonymousName(candidate)
    const initial = getAnonymousInitial(candidate)

    const handleScout = () => {
        setIsScouted(true)
        toast.success('スカウトを送信しました！')
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 pb-20">
            {/* Header */}
            <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-700 sticky top-0 z-50">
                <div className="max-w-6xl mx-auto px-4 md:px-6 py-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <Link to="/">
                                <Button variant="ghost" size="icon" className="rounded-full hover:bg-slate-100 dark:hover:bg-slate-800">
                                    <ArrowLeft className="w-5 h-5 text-slate-500" />
                                </Button>
                            </Link>
                            <div className="flex items-center gap-3">
                                <Avatar className="w-12 h-12 border-2 border-white shadow-sm">
                                    <AvatarFallback className={`text-lg font-bold text-white ${candidate.gender === '男性' ? 'bg-blue-500' : 'bg-pink-500'
                                        }`}>
                                        {initial}
                                    </AvatarFallback>
                                </Avatar>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">{anonymousName}</h1>
                                        <span className="text-sm text-slate-500">({candidate.age}歳 / {candidate.gender})</span>
                                        <Badge variant="outline" className="text-xs font-normal text-slate-400 border-slate-300">
                                            {candidate.id}
                                        </Badge>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-slate-500 mt-0.5">
                                        <MapPin className="w-3.5 h-3.5" />
                                        {getAnonymousLocation(candidate)}
                                        <span className="text-slate-300">|</span>
                                        <Badge variant="secondary" className={`text-xs font-normal ${candidate.disabilityType === '精神障害' ? 'bg-purple-50 text-purple-700' :
                                            candidate.disabilityType === '発達障害' ? 'bg-amber-50 text-amber-700' :
                                                'bg-emerald-50 text-emerald-700'
                                            }`}>
                                            {candidate.disabilityType}
                                        </Badge>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <Button
                                variant={isHidden ? "secondary" : "outline"}
                                size="sm"
                                className={`gap-2 ${isHidden ? 'bg-slate-200 text-slate-600' : 'hover:bg-slate-100 text-slate-500'}`}
                                onClick={() => { setIsHidden(!isHidden); toast(isHidden ? "見送りを取り消しました" : "見送りにしました"); }}
                            >
                                <X className="w-4 h-4" />
                                見送り
                            </Button>
                            <Button
                                variant={isKept ? "secondary" : "outline"}
                                size="sm"
                                className={`gap-2 ${isKept ? 'bg-pink-50 text-pink-600 border-pink-200' : 'hover:bg-pink-50 hover:text-pink-600'}`}
                                onClick={() => { setIsKept(!isKept); toast(isKept ? "気になるリストから削除しました" : "気になるリストに追加しました"); }}
                            >
                                <Heart className={`w-4 h-4 ${isKept ? 'fill-current' : ''}`} />
                                気になる
                            </Button>
                            <Button
                                size="sm"
                                className={`gap-2 text-white shadow-md ${isScouted ? 'bg-slate-400' : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700'}`}
                                onClick={handleScout}
                                disabled={isScouted}
                            >
                                {isScouted ? <CheckCircle2 className="w-4 h-4" /> : <Send className="w-4 h-4" />}
                                {isScouted ? 'スカウト送信済' : 'スカウトを送る'}
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-6xl mx-auto px-4 md:px-6 py-8">
                {/* Privacy Banner */}
                <div className="mb-6 p-3 bg-blue-50/80 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-lg flex items-center justify-between text-sm text-blue-800 dark:text-blue-200">
                    <div className="flex items-center gap-2">
                        <AlertCircle className="w-4 h-4" />
                        詳細情報は応募後に開示されます。現在は匿名表示モードです。
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                    {/* Main Content (Left Column) */}
                    <div className="lg:col-span-2 space-y-8">

                        {/* 1. Personal Info (Career, Disability, Certifications) */}
                        <section>
                            <h2 className="text-lg font-bold flex items-center gap-2 mb-4 text-slate-800 dark:text-slate-100">
                                <FileText className="w-5 h-5 text-slate-500" />
                                本人情報
                            </h2>
                            <Card className="border-slate-200 shadow-md">
                                <CardContent className="p-6 space-y-8">
                                    {/* Basic & Certifications */}
                                    <div className="grid md:grid-cols-2 gap-8">
                                        <div>
                                            <h3 className="text-sm font-semibold text-slate-500 mb-2">障害等級・資格</h3>
                                            <div className="space-y-3">
                                                <div className="flex items-center gap-2">
                                                    <span className="text-xs text-slate-500 w-16">障害等級</span>
                                                    <Badge variant="outline" className="font-normal text-slate-700 py-1">{candidate.disabilityGrade}</Badge>
                                                </div>
                                                {candidate.certifications && candidate.certifications.length > 0 && (
                                                    <div className="flex flex-col gap-1">
                                                        <span className="text-xs text-slate-500">保有資格</span>
                                                        <div className="flex flex-wrap gap-1">
                                                            {candidate.certifications.map((cert, i) => (
                                                                <Badge key={i} variant="secondary" className="bg-slate-100 text-slate-600 font-normal border border-slate-200">
                                                                    {cert}
                                                                </Badge>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-semibold text-slate-500 mb-2">障害の状態</h3>
                                            <div className="bg-slate-50 p-3 rounded-lg text-sm text-slate-700 space-y-1.5 border border-slate-100">
                                                <p><span className="font-semibold text-slate-500 text-xs w-12 inline-block">診断名</span> {candidate.disabilityInfo.diagnosis}</p>
                                                <p><span className="font-semibold text-slate-500 text-xs w-12 inline-block">現状</span> {candidate.disabilityInfo.currentState}</p>
                                                <div className="flex gap-4 mt-1 pt-1 border-t border-slate-200">
                                                    <p><span className="font-semibold text-slate-500 text-xs">通院:</span> {candidate.hospitalVisit.frequency}</p>
                                                    <p><span className="font-semibold text-slate-500 text-xs">服薬:</span> {candidate.hospitalVisit.medication}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <Separator />

                                    {/* Career History */}
                                    <div>
                                        <h3 className="text-sm font-semibold text-slate-500 mb-3">職務経歴</h3>
                                        <div className="relative border-l-2 border-slate-100 ml-2 space-y-6 pb-2">
                                            {candidate.careerHistory.map((history, i) => (
                                                <div key={i} className="pl-6 relative">
                                                    <div className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-2 border-white ${history.isCurrent ? 'bg-blue-500' : 'bg-slate-300'}`}></div>
                                                    <div className="text-xs text-slate-500 mb-1">{history.period}</div>
                                                    <div className={`text-sm ${history.isCurrent ? 'font-bold text-blue-700' : 'text-slate-700'}`}>
                                                        {anonymizeCompanyName(history.content)}
                                                    </div>
                                                    {history.note && <div className="text-xs text-slate-400 mt-1">{history.note}</div>}
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Motivation */}
                                    <div>
                                        <h3 className="text-sm font-semibold text-slate-500 mb-2">志望動機</h3>
                                        <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100 italic">
                                            "{candidate.motivation}"
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>
                        </section>

                        {/* 2. Staff Recommendation */}


                        {/* 3. Strengths & Aptitude */}
                        <section>
                            <h2 className="text-lg font-bold flex items-center gap-2 mb-4 text-slate-800 dark:text-slate-100">
                                <Star className="w-5 h-5 text-amber-500" />
                                本人の強み・適性
                            </h2>
                            <Card className="border-slate-200 shadow-md">
                                <CardContent className="p-6">
                                    {/* Quick Aptitude Summary */}
                                    {candidate.aptitude && candidate.aptitude.length > 0 && (
                                        <div className="mb-6 pb-5 border-b border-slate-100">
                                            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">クイック適性</h3>
                                            <div className="flex flex-wrap gap-2">
                                                {candidate.aptitude.slice(0, 8).map((item, i) => (
                                                    <div
                                                        key={i}
                                                        className={`
                                                            inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium
                                                            transition-all hover:scale-105
                                                            ${item.rating === '◎'
                                                                ? 'bg-pink-50 text-pink-700 border border-pink-200'
                                                                : item.rating === '○'
                                                                    ? 'bg-blue-50 text-blue-700 border border-blue-200'
                                                                    : 'bg-slate-100 text-slate-600 border border-slate-200'
                                                            }
                                                        `}
                                                    >
                                                        <span>{item.field}</span>
                                                        <span className={`
                                                            font-bold
                                                            ${item.rating === '◎' ? 'text-pink-500' : item.rating === '○' ? 'text-blue-500' : 'text-slate-400'}
                                                        `}>
                                                            {item.rating}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    <div className="grid md:grid-cols-2 gap-8">
                                        <div className="space-y-4">
                                            <div>
                                                <h3 className="text-sm font-semibold text-slate-500 mb-2 flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> 得意なこと</h3>
                                                <ul className="space-y-1">
                                                    {candidate.strengths.map((item, i) => (
                                                        <li key={i} className="text-sm text-slate-700 dark:text-slate-300 flex items-start gap-2 bg-emerald-50/50 dark:bg-emerald-900/10 p-2 rounded">
                                                            <span>•</span> {item}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                            <div>
                                                <h3 className="text-sm font-semibold text-slate-500 mb-2 flex items-center gap-1.5"><AlertTriangle className="w-4 h-4 text-amber-500" /> 苦手なこと</h3>
                                                <ul className="space-y-1">
                                                    {candidate.weaknesses.map((item, i) => (
                                                        <li key={i} className="text-sm text-slate-700 dark:text-slate-300 flex items-start gap-2 bg-amber-50/50 dark:bg-amber-900/10 p-2 rounded">
                                                            <span>•</span> {item}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-semibold text-slate-500 mb-2">就労適性（事業所評価）</h3>
                                            <div className="space-y-3">
                                                {candidate.aptitude.map((item, i) => (
                                                    <div key={i} className="flex items-start gap-3 p-3 rounded-lg border border-slate-100 hover:border-slate-200 transition-colors bg-slate-50/50">
                                                        <div className={`
                                                            w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0
                                                            ${item.rating === '◎' ? 'bg-pink-100 text-pink-600' :
                                                                item.rating === '○' ? 'bg-blue-100 text-blue-600' : 'bg-slate-200 text-slate-500'}
                                                        `}>
                                                            {item.rating}
                                                        </div>
                                                        <div>
                                                            <div className="font-semibold text-sm mb-0.5">{item.field}</div>
                                                            <p className="text-xs text-slate-500">{item.comment}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </section>

                        {/* 4. Skills & Results */}
                        <section>
                            <h2 className="text-lg font-bold flex items-center gap-2 mb-4 text-slate-800 dark:text-slate-100">
                                <Briefcase className="w-5 h-5 text-blue-500" />
                                スキル・就労実績
                            </h2>
                            <Card className="border-slate-200 shadow-md">
                                <CardContent className="p-6 space-y-6">
                                    {/* Attendance (Default) */}
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                        <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl text-center">
                                            <div className="text-xs text-slate-500 mb-1">直近出勤率</div>
                                            <div className="text-2xl font-bold text-emerald-600">{candidate.attendanceRate}%</div>
                                        </div>
                                        {candidate.avgWorkHours && (
                                            <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl text-center">
                                                <div className="text-xs text-slate-500 mb-1">平均作業/日</div>
                                                <div className="text-2xl font-bold text-blue-600">{candidate.avgWorkHours}h</div>
                                            </div>
                                        )}
                                    </div>

                                    {/* Skills (Option) */}
                                    {candidate.skills && candidate.skills.length > 0 && (
                                        <div>
                                            <h3 className="text-sm font-semibold text-slate-500 mb-3">習得タスク・スキル</h3>
                                            <div className="grid md:grid-cols-2 gap-3">
                                                {candidate.skills.map((skill, i) => (
                                                    <div key={i} className="flex items-center justify-between p-3 border border-slate-100 rounded-lg">
                                                        <div>
                                                            <div className="text-sm font-medium">{skill.name}</div>
                                                            <div className="text-xs text-slate-400">{skill.category}・{skill.months}ヶ月</div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Monthly Graph (Option - Simple Visual for now) */}
                                    {candidate.monthlyWorkHours && (
                                        <div>
                                            <h3 className="text-sm font-semibold text-slate-500 mb-3">月別作業時間推移</h3>
                                            <div className="h-32 flex items-end justify-between gap-1 md:gap-2 px-2 pb-2 border-b border-l border-slate-200">
                                                {candidate.monthlyWorkHours.map((data, i) => (
                                                    <div key={i} className="flex flex-col items-center gap-1 flex-1 group relative">
                                                        <div
                                                            className="w-full bg-blue-100 hover:bg-blue-200 dark:bg-blue-900/50 rounded-t transition-all relative"
                                                            style={{ height: `${(data.hours / 160) * 100}%` }}
                                                        >
                                                            <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                                                {data.hours}h
                                                            </div>
                                                        </div>
                                                        <span className="text-[10px] text-slate-400 truncate w-full text-center">{data.month.split('年')[1]}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        </section>
                        {/* Staff Recommendation (Moved to bottom) */}
                        <section>
                            <h2 className="text-lg font-bold flex items-center gap-2 mb-4 text-slate-800 dark:text-slate-100">
                                <Quote className="w-5 h-5 text-indigo-500" />
                                スタッフ推薦コメント
                            </h2>
                            <Card className="border-0 shadow-lg bg-gradient-to-br from-indigo-50/50 to-purple-50/50 dark:from-indigo-900/20 dark:to-purple-900/20 overflow-hidden relative">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
                                <CardContent className="p-6 relative z-10">
                                    <div className="flex gap-4">
                                        <div className="mt-1">
                                            <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-600 dark:text-indigo-300">
                                                <User className="w-6 h-6" />
                                            </div>
                                        </div>
                                        <div className="flex-1">
                                            <div className="bg-white/60 dark:bg-slate-800/60 p-5 rounded-2xl rounded-tl-none shadow-sm mb-4">
                                                <p className="text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap text-base">
                                                    {anonymizeStaffComment(candidate.staffComment, candidate)}
                                                </p>
                                            </div>
                                            <div className="flex items-center justify-end gap-2 text-xs text-slate-500">
                                                <span className="font-semibold text-indigo-600 dark:text-indigo-400">担当スタッフ</span>
                                                <span>・</span>
                                                <span>就労継続支援事業所担当者</span>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </section>
                    </div>

                    {/* Side Content (Right Column - Sticky) */}
                    <div className="space-y-6 lg:sticky lg:top-24 h-fit">

                        {/* 1. Desired Conditions (Sticky Priority) */}
                        <Card className="border-0 shadow-lg bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100">
                            <CardHeader className="pb-2">
                                <CardTitle className="text-base flex items-center gap-2">
                                    <Heart className="w-4 h-4 text-pink-400" /> 希望条件
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-3">
                                    <div className="flex items-start gap-3">
                                        <Briefcase className="w-4 h-4 text-slate-400 mt-1" />
                                        <div>
                                            <div className="text-xs text-slate-400">希望職種</div>
                                            <div className="font-semibold">{candidate.desiredJobs.join(' / ')}</div>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <Clock className="w-4 h-4 text-slate-400 mt-1" />
                                        <div>
                                            <div className="text-xs text-slate-400">希望時間</div>
                                            <div className="font-semibold">{candidate.desiredHours}</div>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <DollarSign className="w-4 h-4 text-slate-400 mt-1" />
                                        <div>
                                            <div className="text-xs text-slate-400">希望賃金</div>
                                            <div className="font-semibold">{candidate.desiredWage}</div>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <Train className="w-4 h-4 text-slate-400 mt-1" />
                                        <div>
                                            <div className="text-xs text-slate-400">通勤条件</div>
                                            <div className="font-semibold">{candidate.commute}</div>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* 2. Accommodations */}
                        <Card className="border-slate-200">
                            <CardHeader className="pb-2">
                                <CardTitle className="text-base flex items-center gap-2">
                                    <AlertCircle className="w-4 h-4 text-slate-500" /> 配慮・支援
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <h4 className="text-xs font-semibold text-slate-500 mb-2">配慮事項</h4>
                                    <ul className="space-y-2">
                                        {candidate.accommodations.map((item, i) => (
                                            <li key={i} className="text-sm bg-blue-50 text-blue-800 px-3 py-2 rounded-lg leading-snug">
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {candidate.troubleGuide && candidate.troubleGuide.length > 0 && (
                                    <div>
                                        <h4 className="text-xs font-semibold text-slate-500 mb-2">トラブル対応ガイド</h4>
                                        <div className="space-y-2">
                                            {candidate.troubleGuide.map((guide, i) => (
                                                <div key={i} className="text-xs bg-slate-50 p-2 rounded border border-slate-100">
                                                    <div className="font-semibold text-slate-700 mb-1">Q. {guide.situation}</div>
                                                    <div className="text-slate-600 pl-3 border-l-2 border-amber-300">A. {guide.response}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        {/* Action Buttons (Stacked) */}
                        <div className="space-y-3 pt-4">
                            <Button
                                className={`w-full h-12 text-lg font-bold shadow-lg transition-all ${isScouted ? 'bg-slate-400' : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 hover:scale-[1.02]'}`}
                                onClick={handleScout}
                                disabled={isScouted}
                            >
                                <Send className="w-5 h-5 mr-2" />
                                {isScouted ? 'スカウト送信済み' : 'スカウトを送る'}
                            </Button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}
