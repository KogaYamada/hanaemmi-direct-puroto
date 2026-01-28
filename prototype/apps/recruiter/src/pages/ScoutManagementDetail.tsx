import { useParams, Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { scouts, getStatusLabel, getStatusColor, type ScoutStatus } from '@/data/scoutMock'
import { candidates, getAnonymousName, getAnonymousLocation } from '@/data/candidates'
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
    ExternalLink,
    PlayCircle,
    XCircle,
    Eye
} from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'

export default function ScoutManagementDetail() {
    const { id } = useParams<{ id: string }>()

    const scout = scouts.find(s => s.id === id)
    const candidate = scout ? candidates.find(c => c.id === scout.candidateId) : null

    const [currentStatus, setCurrentStatus] = useState<ScoutStatus>(scout?.status || 'scout_sent')

    if (!scout || !candidate) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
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

    // ステータスに応じたアクションボタンの表示
    const renderActionButtons = () => {
        // 応募があった場合、選考開始ボタンを表示
        if (currentStatus === 'applied') {
            return (
                <div className="space-y-4">
                    <div className="p-4 bg-teal-50 border border-teal-200 rounded-lg">
                        <p className="text-sm text-teal-800 font-medium flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4" />
                            求職者から応募がありました
                        </p>
                        <p className="text-sm text-teal-600 mt-1">
                            選考を開始すると、事業所に通知されます。
                        </p>
                    </div>
                    <Button
                        onClick={handleStartSelection}
                        className="gap-2 bg-amber-600 hover:bg-amber-700 text-white w-full"
                        size="lg"
                    >
                        <PlayCircle className="w-5 h-5" />
                        選考を開始する
                    </Button>
                </div>
            )
        }

        // 選考中の場合、採用/不採用ボタンを表示
        if (currentStatus === 'in_progress') {
            return (
                <div className="space-y-4">
                    <p className="text-sm text-slate-600">
                        選考が進行中です。結果が出たら、以下のボタンで確定してください。
                    </p>
                    <div className="flex gap-3">
                        <Button
                            onClick={handleHire}
                            className="gap-2 bg-emerald-600 hover:bg-emerald-700 text-white flex-1"
                            size="lg"
                        >
                            <CheckCircle2 className="w-5 h-5" />
                            採用
                        </Button>
                        <Button
                            onClick={handleReject}
                            variant="outline"
                            className="gap-2 text-rose-600 hover:text-rose-700 border-rose-200 hover:border-rose-300 flex-1"
                            size="lg"
                        >
                            <XCircle className="w-5 h-5" />
                            不採用
                        </Button>
                    </div>
                </div>
            )
        }

        // その他のステータス
        return (
            <div className="py-4 px-6 bg-slate-50 rounded-lg">
                <p className="text-sm text-slate-500">
                    {currentStatus === 'scout_sent' && 'スカウトを送信しました。求職者からの応募をお待ちください。'}
                    {currentStatus === 'viewed' && '求職者がスカウトを閲覧しました。応募をお待ちください。'}
                    {currentStatus === 'hired' && 'おめでとうございます！採用が決定しました。'}
                    {currentStatus === 'rejected' && '選考の結果、不採用となりました。'}
                    {currentStatus === 'declined' && '求職者から辞退の連絡がありました。'}
                </p>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
            {/* Header */}
            <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-700 sticky top-0 z-50">
                <div className="max-w-4xl mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                                <span className="text-white font-bold text-lg">R</span>
                            </div>
                            <div>
                                <h1 className="text-xl font-bold text-slate-900 dark:text-white">ラクコ人材紹介サービス</h1>
                                <p className="text-xs text-slate-500">スカウト詳細</p>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-4xl mx-auto px-6 py-8">
                {/* Back Button */}
                <div className="mb-6">
                    <Link to="/scouts">
                        <Button
                            variant="ghost"
                            className="gap-2 text-slate-600 hover:text-slate-800"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            スカウト管理に戻る
                        </Button>
                    </Link>
                </div>

                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center gap-4 mb-3">
                        <h2 className="text-2xl font-bold text-slate-800">スカウト詳細</h2>
                        <Badge
                            variant="outline"
                            className={`text-sm ${getStatusColor(currentStatus)}`}
                        >
                            {currentStatus === 'hired' && <CheckCircle2 className="w-3 h-3 mr-1" />}
                            {currentStatus === 'viewed' && <Eye className="w-3 h-3 mr-1" />}
                            {getStatusLabel(currentStatus)}
                        </Badge>
                    </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    {/* スカウト情報 */}
                    <Card className="border-0 shadow-lg">
                        <CardHeader className="pb-3">
                            <CardTitle className="flex items-center gap-2 text-lg">
                                <Send className="w-5 h-5 text-blue-600" />
                                スカウト情報
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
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
                        </CardContent>
                    </Card>

                    {/* 求職者情報 */}
                    <Card className="border-0 shadow-lg">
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
                            <a href={`/candidate/${candidate.id}`} target="_blank" rel="noopener noreferrer">
                                <Button variant="outline" size="sm" className="w-full mt-2 gap-2">
                                    求職者詳細を見る
                                    <ExternalLink className="w-3 h-3" />
                                </Button>
                            </a>
                        </CardContent>
                    </Card>
                </div>

                {/* 事業所情報 */}
                <Card className="mt-6 border-0 shadow-lg">
                    <CardHeader className="pb-3">
                        <CardTitle className="flex items-center gap-2 text-lg">
                            <Building2 className="w-5 h-5 text-indigo-600" />
                            事業所情報
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid md:grid-cols-3 gap-4">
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
                    </CardContent>
                </Card>

                {/* チャットパネル（応募以降で表示） */}
                {['applied', 'in_progress', 'hired', 'rejected'].includes(currentStatus) && (
                    <div className="mt-6">
                        <ChatPanel
                            scoutId={scout.id}
                            currentUserId="comp-current"
                            currentUserType="company"
                            currentUserName="採用担当者"
                        />
                    </div>
                )}

                {/* アクションエリア */}
                <Card className="mt-6 border-0 shadow-lg">
                    <CardHeader className="pb-3">
                        <CardTitle className="text-lg flex items-center gap-2">
                            <PlayCircle className="w-5 h-5 text-amber-600" />
                            選考アクション
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {renderActionButtons()}
                    </CardContent>
                </Card>
            </main>
        </div>
    )
}
