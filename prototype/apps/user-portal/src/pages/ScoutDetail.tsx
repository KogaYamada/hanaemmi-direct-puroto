import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog'
import {
    ArrowLeft,
    Building2,
    MapPin,
    Users,
    Briefcase,
    Clock,
    Banknote,
    MessageSquare,
    Heart,
    X,
    CheckCircle,
    AlertCircle
} from 'lucide-react'
import { toast } from 'sonner'
import { userScouts, getScoutStatusLabel, getScoutStatusColor, type UserScout } from '@/data/userMock'

export default function ScoutDetail() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [scout, setScout] = useState<UserScout | undefined>(
        userScouts.find(s => s.id === id)
    )
    const [showInterestedDialog, setShowInterestedDialog] = useState(false)
    const [showDeclineDialog, setShowDeclineDialog] = useState(false)

    if (!scout) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center">
                <div className="text-center">
                    <AlertCircle className="w-12 h-12 mx-auto mb-4 text-slate-400" />
                    <p className="text-slate-600">スカウトが見つかりません</p>
                    <Button variant="link" onClick={() => navigate('/scouts')}>
                        一覧に戻る
                    </Button>
                </div>
            </div>
        )
    }

    const handleInterested = () => {
        setScout({ ...scout, status: 'interested', interestedAt: new Date().toISOString() })
        setShowInterestedDialog(false)
        toast.success('「興味あり」を表明しました', {
            description: '事業所のスタッフから連絡があります'
        })
    }

    const handleDecline = () => {
        setScout({ ...scout, status: 'declined' })
        setShowDeclineDialog(false)
        toast.success('辞退しました')
    }

    const canShowActions = scout.status === 'scout_sent' || scout.status === 'viewed'
    const isInterested = scout.status === 'interested'
    const isApplied = scout.status === 'applied'
    const isInProgress = scout.status === 'in_progress'
    const isEnded = scout.status === 'hired' || scout.status === 'rejected' || scout.status === 'declined'

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 pb-24">
            {/* ヘッダー */}
            <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
                <div className="max-w-lg mx-auto px-4 py-3 flex items-center gap-3">
                    <Button variant="ghost" size="icon" onClick={() => navigate('/scouts')}>
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                    <h1 className="text-lg font-bold text-slate-800">スカウト詳細</h1>
                </div>
            </header>

            <main className="max-w-lg mx-auto px-4 py-4 space-y-4">
                {/* ステータス表示 */}
                <div className="flex items-center justify-between">
                    <Badge className={`px-3 py-1 text-sm ${getScoutStatusColor(scout.status)}`}>
                        {getScoutStatusLabel(scout.status)}
                    </Badge>
                    {scout.hasUnreadMessages && (
                        <div className="flex items-center gap-1 text-red-500">
                            <MessageSquare className="w-4 h-4" />
                            <span className="text-sm font-medium">未読メッセージあり</span>
                        </div>
                    )}
                </div>

                {/* 企業情報 */}
                <Card className="border-0 shadow-lg">
                    <CardHeader className="pb-2">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl flex items-center justify-center">
                                <Building2 className="w-6 h-6 text-indigo-600" />
                            </div>
                            <div>
                                <CardTitle className="text-lg">{scout.companyName}</CardTitle>
                                <div className="text-sm text-slate-500">{scout.companyIndustry}</div>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                            <Users className="w-4 h-4 text-slate-400" />
                            {scout.companySize}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                            <MapPin className="w-4 h-4 text-slate-400" />
                            {scout.companyLocation}
                        </div>
                    </CardContent>
                </Card>

                {/* 求人情報 */}
                <Card className="border-0 shadow-lg">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-base flex items-center gap-2">
                            <Briefcase className="w-5 h-5 text-indigo-600" />
                            お仕事内容
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <div className="font-semibold text-lg text-slate-800 mb-2">{scout.jobTitle}</div>
                            <p className="text-slate-600">{scout.jobDescription}</p>
                        </div>
                        <Separator />
                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex items-start gap-2">
                                <Banknote className="w-4 h-4 text-emerald-500 mt-0.5" />
                                <div>
                                    <div className="text-xs text-slate-500">給与</div>
                                    <div className="text-sm font-medium text-slate-800">{scout.salary}</div>
                                </div>
                            </div>
                            <div className="flex items-start gap-2">
                                <Clock className="w-4 h-4 text-blue-500 mt-0.5" />
                                <div>
                                    <div className="text-xs text-slate-500">勤務時間</div>
                                    <div className="text-sm font-medium text-slate-800">{scout.workHours}</div>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* スカウトメッセージ */}
                <Card className="border-0 shadow-lg">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-base flex items-center gap-2">
                            <MessageSquare className="w-5 h-5 text-indigo-600" />
                            企業からのメッセージ
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="bg-slate-50 rounded-xl p-4">
                            <p className="text-slate-700 whitespace-pre-line leading-relaxed">
                                {scout.message}
                            </p>
                        </div>
                    </CardContent>
                </Card>

                {/* ステータスごとの案内 */}
                {isInterested && (
                    <Card className="border-0 shadow-lg bg-amber-50">
                        <CardContent className="p-4">
                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                                    <Heart className="w-5 h-5 text-amber-600" />
                                </div>
                                <div>
                                    <div className="font-semibold text-amber-800">興味あり表明済み</div>
                                    <p className="text-sm text-amber-700 mt-1">
                                        事業所のスタッフから連絡がありますので、お待ちください。
                                        面談で詳しくお話しして、応募するかどうかを一緒に決めましょう。
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                )}

                {isApplied && (
                    <Card className="border-0 shadow-lg bg-purple-50">
                        <CardContent className="p-4">
                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                                    <CheckCircle className="w-5 h-5 text-purple-600" />
                                </div>
                                <div>
                                    <div className="font-semibold text-purple-800">応募済み</div>
                                    <p className="text-sm text-purple-700 mt-1">
                                        事業所を通じて応募が完了しました。企業からの連絡をお待ちください。
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                )}

                {isInProgress && (
                    <Card className="border-0 shadow-lg bg-indigo-50">
                        <CardContent className="p-4">
                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
                                    <MessageSquare className="w-5 h-5 text-indigo-600" />
                                </div>
                                <div>
                                    <div className="font-semibold text-indigo-800">選考中</div>
                                    <p className="text-sm text-indigo-700 mt-1">
                                        選考が進んでいます。チャットで企業・事業所とやり取りできます。
                                    </p>
                                    <Button className="mt-3 bg-indigo-600 hover:bg-indigo-700" size="sm">
                                        <MessageSquare className="w-4 h-4 mr-2" />
                                        チャットを開く
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                )}

                {scout.status === 'hired' && (
                    <Card className="border-0 shadow-lg bg-emerald-50">
                        <CardContent className="p-6 text-center">
                            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <CheckCircle className="w-8 h-8 text-emerald-600" />
                            </div>
                            <div className="text-xl font-bold text-emerald-800">採用おめでとうございます！</div>
                            <p className="text-sm text-emerald-700 mt-2">
                                事業所のスタッフと一緒に、入社の準備を進めましょう。
                            </p>
                        </CardContent>
                    </Card>
                )}

                {isEnded && scout.status !== 'hired' && (
                    <Card className="border-0 shadow-lg bg-slate-100">
                        <CardContent className="p-4 text-center">
                            <p className="text-slate-600">この選考は終了しました</p>
                        </CardContent>
                    </Card>
                )}
            </main>

            {/* 固定フッター: アクションボタン */}
            {canShowActions && (
                <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 shadow-lg">
                    <div className="max-w-lg mx-auto flex gap-3">
                        <Button
                            variant="outline"
                            className="flex-1 h-12 text-base border-2"
                            onClick={() => setShowDeclineDialog(true)}
                        >
                            <X className="w-5 h-5 mr-2" />
                            辞退する
                        </Button>
                        <Button
                            className="flex-1 h-12 text-base bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600"
                            onClick={() => setShowInterestedDialog(true)}
                        >
                            <Heart className="w-5 h-5 mr-2" />
                            興味あり
                        </Button>
                    </div>
                </div>
            )}

            {/* 興味あり確認ダイアログ */}
            <Dialog open={showInterestedDialog} onOpenChange={setShowInterestedDialog}>
                <DialogContent className="max-w-sm">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <Heart className="w-5 h-5 text-pink-500" />
                            興味ありを表明しますか？
                        </DialogTitle>
                        <DialogDescription>
                            <div className="bg-pink-50 rounded-lg p-3 mt-3 text-left">
                                <p className="text-sm text-pink-800">
                                    「興味あり」を表明すると、事業所のスタッフに通知されます。
                                </p>
                                <p className="text-sm text-pink-700 mt-2">
                                    スタッフと相談してから、実際に応募するかどうかを決めます。
                                </p>
                            </div>
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="gap-2 sm:gap-0">
                        <Button variant="outline" onClick={() => setShowInterestedDialog(false)}>
                            キャンセル
                        </Button>
                        <Button
                            className="bg-gradient-to-r from-pink-500 to-rose-500"
                            onClick={handleInterested}
                        >
                            興味ありを表明
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* 辞退確認ダイアログ */}
            <Dialog open={showDeclineDialog} onOpenChange={setShowDeclineDialog}>
                <DialogContent className="max-w-sm">
                    <DialogHeader>
                        <DialogTitle>このスカウトを辞退しますか？</DialogTitle>
                        <DialogDescription>
                            辞退すると、このスカウトには応募できなくなります。
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="gap-2 sm:gap-0">
                        <Button variant="outline" onClick={() => setShowDeclineDialog(false)}>
                            キャンセル
                        </Button>
                        <Button variant="destructive" onClick={handleDecline}>
                            辞退する
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    )
}
