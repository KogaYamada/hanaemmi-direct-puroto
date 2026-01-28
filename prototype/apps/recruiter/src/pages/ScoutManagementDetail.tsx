import { useParams, Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter } from '@/components/ui/sheet'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { scouts, getStatusLabel, getStatusColor, type ScoutStatus } from '@/data/scoutMock'
import { candidates, getAnonymousName, getAnonymousInitial, getAnonymousLocation } from '@/data/candidates'
import ChatPanel from '@/components/ChatPanel'
import {
    ArrowLeft,
    Building2,
    User,
    Calendar,
    Clock,
    CheckCircle2,
    MapPin,
    Briefcase,
    Send,
    PlayCircle,
    XCircle,
    Eye,
    Star,
    AlertTriangle,
    FileText,
    GraduationCap,
    Stethoscope,
    MessageSquare
} from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'

export default function ScoutManagementDetail() {
    const { id } = useParams<{ id: string }>()

    const scout = scouts.find(s => s.id === id)
    const candidate = scout ? candidates.find(c => c.id === scout.candidateId) : null

    const [currentStatus, setCurrentStatus] = useState<ScoutStatus>(scout?.status || 'scout_sent')
    const [isDetailSheetOpen, setIsDetailSheetOpen] = useState(false)

    if (!scout || !candidate) {
        return (
            <div className="h-screen flex items-center justify-center bg-slate-50">
                <Card className="max-w-md">
                    <CardContent className="py-12 text-center text-slate-500">
                        スカウト情報が見つかりません
                        <div className="mt-4">
                            <Link to="/scouts">
                                <Button variant="outline">スカウト管理に戻る</Button>
                            </Link>
                        </div>
                    </CardContent>
                </Card>
            </div>
        )
    }

    const formatDate = (dateString: string) => {
        const date = new Date(dateString)
        return date.toLocaleDateString('ja-JP', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    const handleStartSelection = () => {
        setCurrentStatus('in_progress')
        toast.success('選考を開始しました')
    }

    const handleHire = () => {
        setCurrentStatus('hired')
        toast.success('採用を決定しました。おめでとうございます！')
    }

    const handleReject = () => {
        setCurrentStatus('rejected')
        toast.success('不採用としました')
    }

    // チャット表示可能かどうか
    const showChat = ['in_progress', 'hired', 'rejected'].includes(currentStatus)

    return (
        <div className="h-screen flex flex-col overflow-hidden bg-slate-50">
            {/* ===== 固定ヘッダー ===== */}
            <header className="flex-shrink-0 bg-white border-b border-slate-200 px-6 py-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link to="/scouts">
                            <Button
                                variant="ghost"
                                size="sm"
                                className="gap-2 text-slate-600 hover:text-slate-800"
                            >
                                <ArrowLeft className="w-4 h-4" />
                                戻る
                            </Button>
                        </Link>
                        <div className="h-6 w-px bg-slate-300" />
                        <div>
                            <h1 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                                {getAnonymousName(candidate)}
                                <Badge
                                    variant="outline"
                                    className={`text-xs ${getStatusColor(currentStatus)}`}
                                >
                                    {currentStatus === 'hired' && <CheckCircle2 className="w-3 h-3 mr-1" />}
                                    {currentStatus === 'viewed' && <Eye className="w-3 h-3 mr-1" />}
                                    {getStatusLabel(currentStatus)}
                                </Badge>
                            </h1>
                            <p className="text-sm text-slate-500">
                                {candidate.facilityName} より
                            </p>
                        </div>
                    </div>

                    {/* アクションボタン（常に表示） */}
                    <div className="flex items-center gap-3">
                        {currentStatus === 'applied' && (
                            <Button
                                onClick={handleStartSelection}
                                className="gap-2 bg-amber-600 hover:bg-amber-700"
                            >
                                <PlayCircle className="w-4 h-4" />
                                選考を開始する
                            </Button>
                        )}
                        {currentStatus === 'in_progress' && (
                            <>
                                <Button
                                    onClick={handleReject}
                                    variant="outline"
                                    className="gap-2 text-rose-600 border-rose-200 hover:border-rose-300"
                                >
                                    <XCircle className="w-4 h-4" />
                                    不採用
                                </Button>
                                <Button
                                    onClick={handleHire}
                                    className="gap-2 bg-emerald-600 hover:bg-emerald-700"
                                >
                                    <CheckCircle2 className="w-4 h-4" />
                                    採用
                                </Button>
                            </>
                        )}
                        {currentStatus === 'scout_sent' && (
                            <Badge variant="secondary" className="px-4 py-2">
                                応募待ち
                            </Badge>
                        )}
                        {currentStatus === 'viewed' && (
                            <Badge variant="secondary" className="px-4 py-2">
                                <Eye className="w-4 h-4 mr-1" />
                                閲覧済み
                            </Badge>
                        )}
                        {currentStatus === 'hired' && (
                            <Badge className="bg-emerald-500 text-white px-4 py-2">
                                <CheckCircle2 className="w-4 h-4 mr-1" />
                                採用決定
                            </Badge>
                        )}
                        {currentStatus === 'rejected' && (
                            <Badge variant="destructive" className="px-4 py-2">
                                不採用
                            </Badge>
                        )}
                        {currentStatus === 'declined' && (
                            <Badge variant="secondary" className="px-4 py-2">
                                辞退
                            </Badge>
                        )}
                    </div>
                </div>
            </header>

            {/* ===== 2ペイン メインコンテンツ ===== */}
            <div className="flex-1 flex overflow-hidden">
                {/* 左ペイン: スカウト・求職者・事業所情報 */}
                <div className="w-[420px] flex-shrink-0 border-r border-slate-200 bg-white overflow-y-auto">
                    <div className="p-6 space-y-6">
                        {/* スカウト情報 */}
                        <div>
                            <h2 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
                                <Send className="w-5 h-5 text-blue-600" />
                                スカウト情報
                            </h2>
                            <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <div className="text-sm text-slate-500 mb-1 flex items-center gap-1">
                                            <Calendar className="w-3 h-3" /> 送信日時
                                        </div>
                                        <div className="font-medium text-slate-700 text-sm">
                                            {formatDate(scout.sentAt)}
                                        </div>
                                    </div>
                                    {scout.viewedAt && (
                                        <div>
                                            <div className="text-sm text-slate-500 mb-1 flex items-center gap-1">
                                                <Eye className="w-3 h-3" /> 閲覧日時
                                            </div>
                                            <div className="font-medium text-slate-700 text-sm">
                                                {formatDate(scout.viewedAt)}
                                            </div>
                                        </div>
                                    )}
                                </div>
                                {scout.appliedAt && (
                                    <div>
                                        <div className="text-sm text-slate-500 mb-1 flex items-center gap-1">
                                            <CheckCircle2 className="w-3 h-3" /> 応募日時
                                        </div>
                                        <div className="font-medium text-slate-700 text-sm">
                                            {formatDate(scout.appliedAt)}
                                        </div>
                                    </div>
                                )}
                                <div>
                                    <div className="text-sm text-slate-500 mb-1 flex items-center gap-1">
                                        <Clock className="w-3 h-3" /> 最終更新
                                    </div>
                                    <div className="font-medium text-slate-700 text-sm">
                                        {formatDate(scout.updatedAt)}
                                    </div>
                                </div>
                                <div>
                                    <div className="text-sm text-slate-500 mb-2">送信メッセージ</div>
                                    <div className="p-3 bg-slate-50 rounded-lg text-sm text-slate-700 leading-relaxed">
                                        {scout.message}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="border-t border-slate-200" />

                        {/* 求職者情報 */}
                        <div>
                            <h2 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
                                <User className="w-5 h-5 text-emerald-600" />
                                求職者情報
                            </h2>
                            <div className="space-y-4">
                                <div>
                                    <div className="text-sm text-slate-500 mb-1">氏名</div>
                                    <div className="font-semibold text-slate-800">
                                        {getAnonymousName(candidate)}
                                    </div>
                                    <div className="text-xs text-slate-400 mt-1">
                                        {scout.candidateId}
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <div className="text-sm text-slate-500 mb-1">年齢・性別</div>
                                        <div className="font-medium text-slate-700">
                                            {candidate.age}歳 / {candidate.gender}
                                        </div>
                                    </div>
                                    <div>
                                        <div className="text-sm text-slate-500 mb-1">障害種別</div>
                                        <Badge variant="secondary" className="text-xs">
                                            {candidate.disabilityType}
                                        </Badge>
                                    </div>
                                </div>
                                <div className="flex items-center gap-1.5 text-sm text-slate-600">
                                    <MapPin className="w-4 h-4 text-slate-400" />
                                    {getAnonymousLocation(candidate)}
                                </div>
                                <div>
                                    <div className="text-sm text-slate-500 mb-1">出勤率</div>
                                    <div className={`font-semibold ${candidate.attendanceRate >= 90 ? 'text-emerald-600' :
                                        candidate.attendanceRate >= 80 ? 'text-amber-600' : 'text-red-500'
                                        }`}>
                                        {candidate.attendanceRate}%
                                    </div>
                                </div>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="w-full gap-2"
                                    onClick={() => setIsDetailSheetOpen(true)}
                                >
                                    <Eye className="w-3 h-3" />
                                    求職者詳細を見る
                                </Button>
                            </div>
                        </div>

                        <div className="border-t border-slate-200" />

                        {/* 事業所情報 */}
                        <div>
                            <h2 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
                                <Building2 className="w-5 h-5 text-indigo-600" />
                                事業所情報
                            </h2>
                            <div className="space-y-4">
                                <div>
                                    <div className="text-sm text-slate-500 mb-1">事業所名</div>
                                    <div className="font-semibold text-slate-800">
                                        {candidate.facilityName}
                                    </div>
                                </div>
                                <div>
                                    <div className="text-sm text-slate-500 mb-1">担当スタッフ</div>
                                    <div className="font-medium text-slate-700">
                                        {candidate.staffName}
                                    </div>
                                    <div className="text-xs text-slate-400">
                                        {candidate.staffTitle}
                                    </div>
                                </div>
                                <div>
                                    <div className="text-sm text-slate-500 mb-1 flex items-center gap-1">
                                        <Briefcase className="w-3 h-3" /> 希望職種
                                    </div>
                                    <div className="flex flex-wrap gap-1">
                                        {candidate.desiredJobs.slice(0, 3).map((job, i) => (
                                            <Badge key={i} variant="secondary" className="text-xs">
                                                {job}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 右ペイン: チャット */}
                <div className="flex-1 flex flex-col overflow-hidden bg-slate-50">
                    {showChat ? (
                        <ChatPanel
                            scoutId={scout.id}
                            currentUserId="comp-current"
                            currentUserType="company"
                            currentUserName="採用担当者"
                            fullHeight
                        />
                    ) : (
                        <div className="flex-1 flex items-center justify-center">
                            <div className="text-center space-y-4 max-w-md">
                                <div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center mx-auto">
                                    <Send className="w-8 h-8 text-slate-400" />
                                </div>
                                <h3 className="text-lg font-semibold text-slate-700">
                                    チャットは選考開始後に有効になります
                                </h3>
                                <p className="text-sm text-slate-500">
                                    {currentStatus === 'scout_sent' && (
                                        <>
                                            スカウトを送信しました。求職者からの応募をお待ちください。
                                        </>
                                    )}
                                    {currentStatus === 'viewed' && (
                                        <>
                                            求職者がスカウトを閲覧しました。応募をお待ちください。
                                        </>
                                    )}
                                    {currentStatus === 'applied' && (
                                        <>
                                            求職者から応募がありました。「選考を開始する」ボタンを押すと、
                                            チャットでやり取りができるようになります。
                                        </>
                                    )}
                                    {currentStatus === 'declined' && (
                                        <>
                                            求職者から辞退の連絡がありました。
                                        </>
                                    )}
                                </p>
                                {currentStatus === 'applied' && (
                                    <Button
                                        onClick={handleStartSelection}
                                        className="gap-2 bg-amber-600 hover:bg-amber-700"
                                    >
                                        <PlayCircle className="w-4 h-4" />
                                        選考を開始する
                                    </Button>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Candidate Detail Sheet (Side Peek) */}
            <Sheet open={isDetailSheetOpen} onOpenChange={setIsDetailSheetOpen}>
                <SheetContent side="right" className="w-[66vw] max-w-none overflow-y-auto p-0">
                    <div className="flex flex-col h-full">
                        {/* Header */}
                        <SheetHeader className="sticky top-0 z-10 bg-white/95 backdrop-blur-md border-b border-slate-200 p-4">
                            <div className="flex items-center gap-4">
                                <Avatar className="w-14 h-14 border-2 border-white shadow-md">
                                    <AvatarFallback className={`text-xl font-bold text-white ${candidate.gender === '男性' ? 'bg-blue-500' : 'bg-pink-500'}`}>
                                        {getAnonymousInitial(candidate)}
                                    </AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 flex-wrap">
                                        <SheetTitle className="text-xl font-bold">
                                            {getAnonymousName(candidate)}
                                        </SheetTitle>
                                        <span className="text-sm text-slate-500">({candidate.age}歳 / {candidate.gender})</span>
                                    </div>
                                    <SheetDescription className="flex items-center gap-2 text-sm mt-1">
                                        <MapPin className="w-3.5 h-3.5" />
                                        {getAnonymousLocation(candidate)}
                                        <span className="text-slate-300">|</span>
                                        <Badge className={`text-xs font-normal ${candidate.disabilityType === '精神障害' ? 'bg-purple-50 text-purple-700' :
                                            candidate.disabilityType === '発達障害' ? 'bg-amber-50 text-amber-700' :
                                                candidate.disabilityType === '身体障害' ? 'bg-blue-50 text-blue-700' :
                                                    'bg-emerald-50 text-emerald-700'
                                            }`}>
                                            {candidate.disabilityType}
                                        </Badge>
                                    </SheetDescription>
                                </div>
                            </div>
                        </SheetHeader>

                        {/* Main Content Area */}
                        <div className="flex-1 p-6">
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                {/* Left Column - Main Content */}
                                <div className="lg:col-span-2 space-y-6">
                                    {/* 本人情報 */}
                                    <Card className="border-slate-200 shadow-sm">
                                        <CardContent className="p-4 space-y-6">
                                            <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                                                <User className="w-4 h-4 text-slate-500" /> 本人情報
                                            </h3>

                                            {/* 障害の状態 */}
                                            <div>
                                                <h4 className="text-xs font-semibold text-slate-500 mb-2 flex items-center gap-1">
                                                    <FileText className="w-3.5 h-3.5" /> 障害の状態
                                                </h4>
                                                <div className="grid grid-cols-2 gap-4">
                                                    <div className="bg-slate-50 p-3 rounded-lg text-sm space-y-1">
                                                        <div><span className="text-slate-500 text-xs">障害等級:</span> <span className="font-medium">{candidate.disabilityGrade}</span></div>
                                                        <div><span className="text-slate-500 text-xs">診断名:</span> {candidate.disabilityInfo.diagnosis}</div>
                                                        <div><span className="text-slate-500 text-xs">発症:</span> {candidate.disabilityInfo.onset}</div>
                                                        <div><span className="text-slate-500 text-xs">現状:</span> {candidate.disabilityInfo.currentState}</div>
                                                    </div>
                                                    <div className="bg-slate-50 p-3 rounded-lg text-sm space-y-1">
                                                        <div><span className="text-slate-500 text-xs">通院:</span> {candidate.hospitalVisit.frequency}</div>
                                                        <div><span className="text-slate-500 text-xs">服薬:</span> {candidate.hospitalVisit.medication}</div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* 職務経歴 */}
                                            <div>
                                                <h4 className="text-xs font-semibold text-slate-500 mb-2 flex items-center gap-1">
                                                    <GraduationCap className="w-3.5 h-3.5" /> 職務経歴
                                                </h4>
                                                <div className="relative border-l-2 border-slate-100 ml-2 space-y-4 pb-2">
                                                    {candidate.careerHistory.map((history, i) => (
                                                        <div key={i} className="pl-5 relative">
                                                            <div className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-2 border-white ${history.isCurrent ? 'bg-blue-500' : 'bg-slate-300'}`}></div>
                                                            <div className="text-xs text-slate-500 mb-0.5">{history.period}</div>
                                                            <div className={`text-sm ${history.isCurrent ? 'font-bold text-blue-700' : 'text-slate-700'}`}>
                                                                {history.content}
                                                            </div>
                                                            {history.note && <div className="text-xs text-slate-400 mt-0.5">{history.note}</div>}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>

                                    {/* スキル・就労実績 */}
                                    <Card className="border-slate-200 shadow-sm">
                                        <CardContent className="p-4 space-y-4">
                                            <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                                                <Briefcase className="w-4 h-4 text-blue-500" /> スキル・就労実績
                                            </h3>
                                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                                <div className="bg-emerald-50 rounded-xl p-4 text-center">
                                                    <div className="text-xs text-emerald-600 mb-1 flex items-center justify-center gap-1">
                                                        <Clock className="w-3 h-3" /> 出勤率
                                                    </div>
                                                    <div className="text-2xl font-bold text-emerald-700">{candidate.attendanceRate}%</div>
                                                </div>
                                                {candidate.avgWorkHours && (
                                                    <div className="bg-blue-50 rounded-xl p-4 text-center">
                                                        <div className="text-xs text-blue-600 mb-1">平均作業/日</div>
                                                        <div className="text-2xl font-bold text-blue-700">{candidate.avgWorkHours}h</div>
                                                    </div>
                                                )}
                                            </div>
                                        </CardContent>
                                    </Card>

                                    {/* スタッフ推薦コメント */}
                                    <Card className="border-0 shadow-lg bg-gradient-to-br from-indigo-50/50 to-purple-50/50 overflow-hidden">
                                        <CardContent className="p-5">
                                            <h3 className="text-sm font-semibold text-indigo-700 mb-3 flex items-center gap-2">
                                                <MessageSquare className="w-4 h-4" /> スタッフ推薦コメント
                                            </h3>
                                            <div className="bg-white/60 p-4 rounded-xl shadow-sm mb-3">
                                                <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                                                    {candidate.staffComment}
                                                </p>
                                            </div>
                                            <div className="text-xs text-slate-500 text-right">
                                                <span className="font-semibold text-indigo-600">{candidate.staffName}</span>
                                                <span className="mx-1">・</span>
                                                {candidate.staffTitle} - {candidate.facilityName}
                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>

                                {/* Right Column - Sidebar */}
                                <div className="space-y-4 lg:sticky lg:top-24 h-fit">
                                    {/* 本人の強み・適性 */}
                                    <Card className="border-slate-200 shadow-sm">
                                        <CardContent className="p-4">
                                            <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                                                <Star className="w-4 h-4 text-amber-500" /> 本人の強み・適性
                                            </h3>

                                            {/* Quick Aptitude Summary */}
                                            {candidate.aptitude && candidate.aptitude.length > 0 && (
                                                <div className="mb-4 pb-4 border-b border-slate-100">
                                                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">クイック適性</h4>
                                                    <div className="flex flex-wrap gap-1.5">
                                                        {candidate.aptitude.slice(0, 8).map((item, i) => (
                                                            <div
                                                                key={i}
                                                                className={`
                                                                    inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium
                                                                    ${item.rating === '◎'
                                                                        ? 'bg-pink-50 text-pink-700 border border-pink-200'
                                                                        : item.rating === '○'
                                                                            ? 'bg-blue-50 text-blue-700 border border-blue-200'
                                                                            : 'bg-slate-100 text-slate-600 border border-slate-200'
                                                                    }
                                                                `}
                                                                title={item.comment}
                                                            >
                                                                <span>{item.field}</span>
                                                                <span className={`font-bold ${item.rating === '◎' ? 'text-pink-500' : item.rating === '○' ? 'text-blue-500' : 'text-slate-400'}`}>
                                                                    {item.rating}
                                                                </span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}

                                            <div className="space-y-4">
                                                <div>
                                                    <h4 className="text-xs font-semibold text-emerald-600 mb-2 flex items-center gap-1">
                                                        <CheckCircle2 className="w-3.5 h-3.5" /> 得意なこと
                                                    </h4>
                                                    <ul className="space-y-1.5">
                                                        {candidate.strengths.map((item, i) => (
                                                            <li key={i} className="text-xs text-slate-700 bg-emerald-50/50 p-2 rounded">• {item}</li>
                                                        ))}
                                                    </ul>
                                                </div>
                                                <div>
                                                    <h4 className="text-xs font-semibold text-amber-600 mb-2 flex items-center gap-1">
                                                        <AlertTriangle className="w-3.5 h-3.5" /> 苦手なこと
                                                    </h4>
                                                    <ul className="space-y-1.5">
                                                        {candidate.weaknesses.map((item, i) => (
                                                            <li key={i} className="text-xs text-slate-700 bg-amber-50/50 p-2 rounded">• {item}</li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>

                                    {/* 配慮・支援 */}
                                    <Card className="border-slate-200">
                                        <CardContent className="p-4 space-y-4">
                                            <h3 className="text-sm font-bold flex items-center gap-2 text-slate-800">
                                                <Stethoscope className="w-4 h-4 text-slate-500" /> 配慮・支援
                                            </h3>
                                            <ul className="space-y-2">
                                                {candidate.accommodations.map((item, i) => (
                                                    <li key={i} className="text-sm bg-blue-50 text-blue-800 px-3 py-2 rounded-lg leading-snug">
                                                        {item}
                                                    </li>
                                                ))}
                                            </ul>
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
                                </div>
                            </div>
                        </div>

                        {/* Footer Actions */}
                        <SheetFooter className="sticky bottom-0 bg-white/95 backdrop-blur-md border-t border-slate-200 p-4 flex-row justify-end gap-3">
                            <Button variant="outline" onClick={() => setIsDetailSheetOpen(false)}>
                                閉じる
                            </Button>
                        </SheetFooter>
                    </div>
                </SheetContent>
            </Sheet>
        </div>
    )
}
