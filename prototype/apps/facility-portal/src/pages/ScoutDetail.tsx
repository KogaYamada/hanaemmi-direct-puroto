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
            <div className="max-w-4xl mx-auto px-4 md:px-6 py-8">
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

    // ステータスに応じたアクションボタンの表示
    const renderActionButtons = () => {
        if (canApply(currentStatus)) {
            return (
                <div className="space-y-4">
                    <p className="text-sm text-slate-600">
                        このスカウトに対して、応募するか辞退するかを選択してください。
                    </p>
                    <div className="flex gap-3">
                        <Button
                            onClick={handleApply}
                            className="gap-2 bg-teal-600 hover:bg-teal-700 text-white flex-1"
                            size="lg"
                        >
                            <Send className="w-5 h-5" />
                            応募する
                        </Button>
                        <Button
                            onClick={handleDecline}
                            variant="outline"
                            className="gap-2 text-slate-600 hover:text-slate-800 flex-1"
                            size="lg"
                        >
                            <XCircle className="w-5 h-5" />
                            辞退する
                        </Button>
                    </div>
                </div>
            )
        }

        if (canDecline(currentStatus)) {
            return (
                <div className="space-y-4">
                    <p className="text-sm text-slate-600">
                        応募済みです。企業からの連絡をお待ちください。
                    </p>
                    <Button
                        onClick={handleDecline}
                        variant="outline"
                        className="gap-2 text-slate-600 hover:text-slate-800"
                    >
                        <XCircle className="w-4 h-4" />
                        応募を取り消す
                    </Button>
                </div>
            )
        }

        // 終了ステータス（in_progress, hired, rejected, declined）の場合
        return (
            <div className="py-4 px-6 bg-slate-50 rounded-lg">
                <p className="text-sm text-slate-500">
                    {currentStatus === 'in_progress' && '選考が進行中です。企業からの連絡をお待ちください。'}
                    {currentStatus === 'hired' && 'おめでとうございます！採用が決定しました。'}
                    {currentStatus === 'rejected' && '選考の結果、不採用となりました。'}
                    {currentStatus === 'declined' && 'このスカウトは辞退しました。'}
                </p>
            </div>
        )
    }

    return (
        <div className="max-w-4xl mx-auto px-4 md:px-6 py-8">
            {/* Back Button */}
            <div className="mb-6">
                <Button
                    variant="ghost"
                    onClick={() => navigate('/scouts')}
                    className="gap-2 text-slate-600 hover:text-slate-800"
                >
                    <ArrowLeft className="w-4 h-4" />
                    選考一覧に戻る
                </Button>
            </div>

            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center gap-4 mb-3">
                    <h1 className="text-2xl font-bold text-slate-800">スカウト詳細</h1>
                    <Badge
                        variant="outline"
                        className={`text-sm ${getStatusColor(currentStatus)}`}
                    >
                        {currentStatus === 'hired' && <CheckCircle2 className="w-3 h-3 mr-1" />}
                        {currentStatus === 'viewed' && <Eye className="w-3 h-3 mr-1" />}
                        {getStatusLabel(currentStatus)}
                    </Badge>
                </div>
                <p className="text-slate-500">スカウトID: {scout.id}</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {/* 求職者情報 */}
                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="flex items-center gap-2 text-lg">
                            <User className="w-5 h-5 text-emerald-600" />
                            求職者情報
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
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
                            <Button variant="outline" size="sm" className="w-full mt-2">
                                求職者詳細を見る
                            </Button>
                        </Link>
                    </CardContent>
                </Card>

                {/* 企業情報 */}
                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="flex items-center gap-2 text-lg">
                            <Building2 className="w-5 h-5 text-blue-600" />
                            スカウト企業
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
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
                                {scout.recruiter.email && (
                                    <div className="col-span-2">
                                        <div className="text-slate-500 mb-0.5">メールアドレス</div>
                                        <div className="text-slate-800 font-mono">{scout.recruiter.email}</div>
                                    </div>
                                )}
                                {scout.recruiter.phoneNumber && (
                                    <div>
                                        <div className="text-slate-500 mb-0.5">電話番号</div>
                                        <div className="text-slate-800 font-mono">{scout.recruiter.phoneNumber}</div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* チャットパネル（応募以降で表示） */}
            {['applied', 'in_progress', 'hired', 'rejected'].includes(currentStatus) && (
                <div className="mt-6">
                    <ChatPanel
                        scoutId={scout.id}
                        currentUserId="fac-001"
                        currentUserType="facility"
                        currentUserName="山本（ひまわり福祉）"
                    />
                </div>
            )}

            {/* アクションエリア */}
            <Card className="mt-6">
                <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center gap-2">
                        <Send className="w-5 h-5 text-teal-600" />
                        応募アクション
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    {renderActionButtons()}
                </CardContent>
            </Card>
        </div>
    )
}
