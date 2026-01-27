import { useParams, Link, useNavigate } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
    scouts,
    getStatusLabel,
    getStatusColor,
    type ScoutStatus
} from '@/data/scoutMock'
import { candidates } from '@/data/candidates'
import {
    ArrowLeft,
    Building2,
    User,
    Calendar,
    Clock,
    CheckCircle2,
    XCircle,
    PlayCircle,
    Mail
} from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'

// ステータス変更ボタンの定義
const statusActions: { status: ScoutStatus; label: string; icon: React.ComponentType<{ className?: string }>; colorClass: string }[] = [
    { status: 'scout_received', label: 'スカウト受信', icon: Mail, colorClass: 'bg-blue-500 hover:bg-blue-600' },
    { status: 'in_progress', label: '選考中', icon: PlayCircle, colorClass: 'bg-amber-500 hover:bg-amber-600' },
    { status: 'hired', label: '採用', icon: CheckCircle2, colorClass: 'bg-emerald-500 hover:bg-emerald-600' },
    { status: 'rejected', label: '辞退/不採用', icon: XCircle, colorClass: 'bg-slate-500 hover:bg-slate-600' },
]

export default function ScoutDetail() {
    const { id } = useParams<{ id: string }>()
    const navigate = useNavigate()

    const scout = scouts.find(s => s.id === id)
    const candidate = scout ? candidates.find(c => c.id === scout.candidateId) : null

    const [currentStatus, setCurrentStatus] = useState<ScoutStatus>(scout?.status || 'scout_received')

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

    const handleStatusChange = (newStatus: ScoutStatus) => {
        setCurrentStatus(newStatus)
        toast.success(`ステータスを「${getStatusLabel(newStatus)}」に変更しました`)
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
                    <h1 className="text-2xl font-bold text-slate-800">選考詳細</h1>
                    <Badge
                        variant="outline"
                        className={`text-sm ${getStatusColor(currentStatus)}`}
                    >
                        {currentStatus === 'hired' && <CheckCircle2 className="w-3 h-3 mr-1" />}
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
                    </CardContent>
                </Card>
            </div>

            {/* ステータス変更 */}
            <Card className="mt-6">
                <CardHeader className="pb-3">
                    <CardTitle className="text-lg">ステータス変更</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-wrap gap-3">
                        {statusActions.map(action => {
                            const Icon = action.icon
                            const isActive = currentStatus === action.status
                            return (
                                <Button
                                    key={action.status}
                                    onClick={() => handleStatusChange(action.status)}
                                    disabled={isActive}
                                    className={`gap-2 ${isActive ? 'ring-2 ring-offset-2 ring-slate-400' : ''} ${action.colorClass} text-white`}
                                >
                                    <Icon className="w-4 h-4" />
                                    {action.label}
                                </Button>
                            )
                        })}
                    </div>
                    <p className="text-xs text-slate-400 mt-3">
                        ※ ステータスを変更すると、関係者に通知されます
                    </p>
                </CardContent>
            </Card>
        </div>
    )
}
