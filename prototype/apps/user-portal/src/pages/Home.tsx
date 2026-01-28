import { Link, useNavigate } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
    Mail,
    MessageSquare,
    ChevronRight,
    Building2,
    LogOut,
    FileCheck,
    User
} from 'lucide-react'
import { currentUser, userScouts, getScoutStatusLabel, getScoutStatusColor } from '@/data/userMock'

export default function Home() {
    const navigate = useNavigate()

    // 統計
    const newScoutsCount = userScouts.filter(s => s.status === 'scout_sent').length
    const unreadMessagesCount = userScouts.filter(s => s.hasUnreadMessages).length
    const inProgressScouts = userScouts.filter(s => s.status === 'in_progress' || s.status === 'applied' || s.status === 'interested')
    const recentScouts = userScouts.filter(s => s.status === 'scout_sent' || s.status === 'viewed').slice(0, 3)

    const handleLogout = () => {
        localStorage.removeItem('user_authenticated')
        navigate('/login')
    }

    const formatDate = (dateString: string) => {
        const date = new Date(dateString)
        return `${date.getMonth() + 1}/${date.getDate()}`
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
            {/* ヘッダー */}
            <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
                <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Avatar className="w-10 h-10 border-2 border-white shadow">
                            <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white font-bold">
                                {currentUser.name.charAt(0)}
                            </AvatarFallback>
                        </Avatar>
                        <div>
                            <div className="font-bold text-slate-800">{currentUser.name} さん</div>
                            <div className="text-xs text-slate-500">{currentUser.id}</div>
                        </div>
                    </div>
                    <Button variant="ghost" size="icon" onClick={handleLogout}>
                        <LogOut className="w-5 h-5 text-slate-500" />
                    </Button>
                </div>
            </header>

            <main className="max-w-lg mx-auto px-5 py-8 space-y-8">
                {/* お知らせカード */}
                <div className="grid grid-cols-2 gap-4">
                    <Link to="/scouts">
                        <Card className="border-0 shadow-md bg-gradient-to-br from-blue-500 to-indigo-600 text-white cursor-pointer hover:shadow-lg transition-shadow">
                            <CardContent className="p-5">
                                <div className="flex items-center gap-2 mb-2">
                                    <Mail className="w-5 h-5 opacity-80" />
                                    <span className="text-sm font-medium opacity-90">新着スカウト</span>
                                </div>
                                <div className="text-3xl font-bold">{newScoutsCount}<span className="text-lg ml-1">件</span></div>
                            </CardContent>
                        </Card>
                    </Link>
                    <Link to="/scouts">
                        <Card className="border-0 shadow-md bg-gradient-to-br from-amber-500 to-orange-500 text-white cursor-pointer hover:shadow-lg transition-shadow">
                            <CardContent className="p-5">
                                <div className="flex items-center gap-2 mb-2">
                                    <MessageSquare className="w-5 h-5 opacity-80" />
                                    <span className="text-sm font-medium opacity-90">未読メッセージ</span>
                                </div>
                                <div className="text-3xl font-bold">{unreadMessagesCount}<span className="text-lg ml-1">件</span></div>
                            </CardContent>
                        </Card>
                    </Link>
                </div>

                {/* 最新のスカウト */}
                <Card className="border-0 shadow-lg">
                    <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-base flex items-center gap-2">
                                <Mail className="w-5 h-5 text-blue-600" />
                                最新のスカウト
                            </CardTitle>
                            <Link to="/scouts" className="text-sm text-indigo-600 hover:underline flex items-center gap-1">
                                すべて見る <ChevronRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {recentScouts.length === 0 ? (
                            <div className="text-center py-6 text-slate-500">
                                <Mail className="w-10 h-10 mx-auto mb-2 opacity-30" />
                                <p>新しいスカウトはありません</p>
                            </div>
                        ) : (
                            recentScouts.map(scout => (
                                <Link key={scout.id} to={`/scouts/${scout.id}`}>
                                    <div className="p-3 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                                        <div className="flex items-start justify-between mb-1">
                                            <div className="font-semibold text-slate-800">{scout.companyName}</div>
                                            <div className="flex items-center gap-2">
                                                <Badge className={getScoutStatusColor(scout.status)}>
                                                    {getScoutStatusLabel(scout.status)}
                                                </Badge>
                                            </div>
                                        </div>
                                        <div className="text-sm text-slate-600 line-clamp-1 mb-1">
                                            {scout.jobTitle}
                                        </div>
                                        <div className="text-xs text-slate-400">
                                            {formatDate(scout.sentAt)} 受信
                                        </div>
                                    </div>
                                </Link>
                            ))
                        )}
                    </CardContent>
                </Card>

                {/* 選考中の企業 */}
                {inProgressScouts.length > 0 && (
                    <Card className="border-0 shadow-lg">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-base flex items-center gap-2">
                                <Building2 className="w-5 h-5 text-indigo-600" />
                                進行中の選考
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {inProgressScouts.map(scout => (
                                <Link key={scout.id} to={`/scouts/${scout.id}`}>
                                    <div className="p-3 bg-indigo-50 rounded-xl hover:bg-indigo-100 transition-colors flex items-center justify-between">
                                        <div>
                                            <div className="font-semibold text-slate-800">{scout.companyName}</div>
                                            <Badge className={`mt-1 ${getScoutStatusColor(scout.status)}`}>
                                                {getScoutStatusLabel(scout.status)}
                                            </Badge>
                                        </div>
                                        {scout.hasUnreadMessages && (
                                            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                                        )}
                                    </div>
                                </Link>
                            ))}
                        </CardContent>
                    </Card>
                )}

                {/* メニュー */}
                <Card className="border-0 shadow-lg">
                    <CardContent className="p-2">
                        <Link to="/consent">
                            <div className="p-3 hover:bg-slate-50 rounded-lg flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                                        <FileCheck className="w-5 h-5 text-emerald-600" />
                                    </div>
                                    <div>
                                        <div className="font-medium text-slate-800">掲載許可</div>
                                        <div className="text-xs text-slate-500">
                                            {currentUser.consentStatus === 'agreed' ? '公開中' : '未設定'}
                                        </div>
                                    </div>
                                </div>
                                <ChevronRight className="w-5 h-5 text-slate-400" />
                            </div>
                        </Link>
                        <Link to="/profile">
                            <div className="p-3 hover:bg-slate-50 rounded-lg flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                        <User className="w-5 h-5 text-blue-600" />
                                    </div>
                                    <div>
                                        <div className="font-medium text-slate-800">マイプロフィール</div>
                                        <div className="text-xs text-slate-500">企業への表示内容を確認</div>
                                    </div>
                                </div>
                                <ChevronRight className="w-5 h-5 text-slate-400" />
                            </div>
                        </Link>
                    </CardContent>
                </Card>

                {/* 所属事業所 */}
                <div className="text-center text-sm text-slate-500 pb-4">
                    <p>所属事業所</p>
                    <p className="font-medium text-slate-700">{currentUser.facilityName}</p>
                </div>
            </main>
        </div>
    )
}
