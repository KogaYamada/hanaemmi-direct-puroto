import { useParams, Link, useNavigate } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
    scouts,
    getStatusLabel,
    getStatusColor,
    canApply,
    canDecline,
    type ScoutStatus
} from '@/data/scoutMock'
import { candidates } from '@/data/candidates'
import ChatPanel from '@/components/ChatPanel'
import {
    ArrowLeft,
    Building2,
    User,
    Calendar,
    Clock,
    CheckCircle2,
    XCircle,
    Send,
    Eye
} from 'lucide-react'
import { useState, useEffect } from 'react'
import { toast } from 'sonner'

export default function ScoutDetail() {
    const { id } = useParams<{ id: string }>()
    const navigate = useNavigate()

    const scout = scouts.find(s => s.id === id)
    const candidate = scout ? candidates.find(c => c.id === scout.candidateId) : null

    const [currentStatus, setCurrentStatus] = useState<ScoutStatus>(scout?.status || 'scout_sent')

    // 閲覧時に自動的にステータスを更新
    useEffect(() => {
        if (scout && scout.status === 'scout_sent') {
            setCurrentStatus('viewed')
            toast.info('スカウトを閲覧しました')
        }
    }, [scout])

    if (!scout || !candidate) {
        return (
            <div className="h-screen flex items-center justify-center">
                <Card>
                    <CardContent className="py-12 text-center text-slate-500">
                        スカウト情報が見つかりません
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

    const handleApply = () => {
        setCurrentStatus('applied')
        toast.success('応募しました。企業からの連絡をお待ちください。')
    }

    const handleDecline = () => {
        setCurrentStatus('declined')
        toast.success('スカウトを辞退しました')
    }

    // チャット表示可能かどうか
    const showChat = ['in_progress', 'hired', 'rejected'].includes(currentStatus)

    return (
        <div className="h-screen flex flex-col overflow-hidden bg-slate-50">
            {/* ===== 固定ヘッダー ===== */}
            <header className="flex-shrink-0 bg-white border-b border-slate-200 px-6 py-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => navigate('/scouts')}
                            className="gap-2 text-slate-600 hover:text-slate-800"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            戻る
                        </Button>
                        <div className="h-6 w-px bg-slate-300" />
                        <div>
                            <h1 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                                {candidate.lastName} {candidate.firstName}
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
                                {scout.companyName} からのスカウト
                            </p>
                        </div>
                    </div>

                    {/* アクションボタン（常に表示） */}
                    <div className="flex items-center gap-3">
                        {canApply(currentStatus) && (
                            <>
                                <Button
                                    onClick={handleDecline}
                                    variant="outline"
                                    className="gap-2"
                                >
                                    <XCircle className="w-4 h-4" />
                                    辞退する
                                </Button>
                                <Button
                                    onClick={handleApply}
                                    className="gap-2 bg-teal-600 hover:bg-teal-700"
                                >
                                    <Send className="w-4 h-4" />
                                    応募する
                                </Button>
                            </>
                        )}
                        {canDecline(currentStatus) && (
                            <Button
                                onClick={handleDecline}
                                variant="outline"
                                className="gap-2"
                            >
                                <XCircle className="w-4 h-4" />
                                応募を取り消す
                            </Button>
                        )}
                        {currentStatus === 'in_progress' && (
                            <Badge variant="secondary" className="px-4 py-2">
                                選考進行中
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
                                辞退済み
                            </Badge>
                        )}
                    </div>
                </div>
            </header>

            {/* ===== 2ペイン メインコンテンツ ===== */}
            <div className="flex-1 flex overflow-hidden">
                {/* 左ペイン: 候補者・スカウト情報 */}
                <div className="w-[400px] flex-shrink-0 border-r border-slate-200 bg-white overflow-y-auto">
                    <div className="p-6 space-y-6">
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
                                        {candidate.lastName} {candidate.firstName}
                                    </div>
                                    <div className="text-xs text-slate-400">
                                        {candidate.lastNameKana} {candidate.firstNameKana}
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
                                <div>
                                    <div className="text-sm text-slate-500 mb-1">出勤率</div>
                                    <div className={`font-semibold ${candidate.attendanceRate >= 90 ? 'text-emerald-600' :
                                        candidate.attendanceRate >= 80 ? 'text-amber-600' : 'text-red-500'
                                        }`}>
                                        {candidate.attendanceRate}%
                                    </div>
                                </div>
                                <Link to={`/candidates/${candidate.id}`}>
                                    <Button variant="outline" size="sm" className="w-full">
                                        求職者詳細を見る
                                    </Button>
                                </Link>
                            </div>
                        </div>

                        <div className="border-t border-slate-200" />

                        {/* スカウト企業情報 */}
                        <div>
                            <h2 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
                                <Building2 className="w-5 h-5 text-blue-600" />
                                スカウト企業
                            </h2>
                            <div className="space-y-4">
                                <div>
                                    <div className="text-sm text-slate-500 mb-1">企業名</div>
                                    <div className="font-semibold text-slate-800">
                                        {scout.companyName}
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <div className="text-sm text-slate-500 mb-1 flex items-center gap-1">
                                            <Calendar className="w-3 h-3" /> 受信日時
                                        </div>
                                        <div className="font-medium text-slate-700 text-sm">
                                            {formatDate(scout.sentAt)}
                                        </div>
                                    </div>
                                    <div>
                                        <div className="text-sm text-slate-500 mb-1 flex items-center gap-1">
                                            <Clock className="w-3 h-3" /> 最終更新
                                        </div>
                                        <div className="font-medium text-slate-700 text-sm">
                                            {formatDate(scout.updatedAt)}
                                        </div>
                                    </div>
                                </div>
                                {scout.message && (
                                    <div>
                                        <div className="text-sm text-slate-500 mb-1">スカウトメッセージ</div>
                                        <div className="p-3 bg-slate-50 rounded-lg text-sm text-slate-700">
                                            {scout.message}
                                        </div>
                                    </div>
                                )}
                                <div className="pt-4 border-t border-slate-100">
                                    <h4 className="font-medium text-slate-800 mb-3 flex items-center gap-2">
                                        <User className="w-4 h-4 text-slate-500" />
                                        担当者情報
                                    </h4>
                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                        <div>
                                            <div className="text-slate-500 mb-0.5">氏名</div>
                                            <div className="font-medium text-slate-800">{scout.recruiter.name}</div>
                                        </div>
                                        {scout.recruiter.department && (
                                            <div>
                                                <div className="text-slate-500 mb-0.5">部署・役職</div>
                                                <div className="text-slate-800">{scout.recruiter.department}</div>
                                            </div>
                                        )}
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
                            currentUserId="fac-001"
                            currentUserType="facility"
                            currentUserName="山本（ひまわり福祉）"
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
                                    {canApply(currentStatus) && (
                                        <>
                                            「応募する」ボタンを押すと、企業に応募が通知され、
                                            選考が開始されます。選考開始後、チャットで企業・事業所と
                                            やり取りができるようになります。
                                        </>
                                    )}
                                    {currentStatus === 'applied' && (
                                        <>
                                            応募が完了しました。企業が選考を開始すると、
                                            チャットでやり取りができるようになります。
                                        </>
                                    )}
                                    {currentStatus === 'declined' && (
                                        <>
                                            このスカウトは辞退されました。
                                        </>
                                    )}
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
