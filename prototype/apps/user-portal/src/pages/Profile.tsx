import { useNavigate } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import {
    ArrowLeft,
    User,
    MapPin,
    Calendar,
    Heart,
    Briefcase,
    Clock,
    CheckCircle,
    Info
} from 'lucide-react'
import { currentUser } from '@/data/userMock'

export default function Profile() {
    const navigate = useNavigate()

    // モック: 企業に表示されるプロフィール情報
    const displayProfile = {
        anonymousName: 'Y.T さん',
        age: 28,
        gender: '男性',
        location: '東京都渋谷区',
        disabilityType: '精神障害',
        disabilityGrade: '3級',
        attendanceRate: 92,
        avgWorkHours: 5.5,
        skills: ['Excel', 'データ入力', 'PC操作'],
        strengths: ['コツコツ作業', '正確性', '時間管理'],
        workHistory: '事務アシスタント経験あり',
        staffComment: '集中力が高く、細かい作業も丁寧に取り組めます。'
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
            {/* ヘッダー */}
            <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
                <div className="max-w-lg mx-auto px-4 py-3 flex items-center gap-3">
                    <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                    <h1 className="text-lg font-bold text-slate-800">マイプロフィール</h1>
                </div>
            </header>

            <main className="max-w-lg mx-auto px-4 py-6 space-y-6">
                {/* 注意書き */}
                <div className="bg-blue-50 rounded-xl p-4 flex items-start gap-3">
                    <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-blue-700">
                        <p className="font-medium mb-1">企業に表示される内容です</p>
                        <p>このプロフィールは企業があなたを検索した時に表示されます。編集は事業所スタッフにご相談ください。</p>
                    </div>
                </div>

                {/* プロフィールカード */}
                <Card className="border-0 shadow-lg">
                    <CardContent className="p-6">
                        <div className="flex items-center gap-4 mb-4">
                            <Avatar className="w-16 h-16 border-2 border-white shadow-lg">
                                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white text-xl font-bold">
                                    {displayProfile.anonymousName.charAt(0)}
                                </AvatarFallback>
                            </Avatar>
                            <div>
                                <div className="text-xl font-bold text-slate-800">{displayProfile.anonymousName}</div>
                                <div className="flex items-center gap-2 text-slate-600">
                                    <Calendar className="w-4 h-4" />
                                    {displayProfile.age}歳 / {displayProfile.gender}
                                </div>
                                <div className="flex items-center gap-2 text-slate-600">
                                    <MapPin className="w-4 h-4" />
                                    {displayProfile.location}
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-2 flex-wrap">
                            <Badge variant="outline" className="border-indigo-200 text-indigo-700">
                                {displayProfile.disabilityType}
                            </Badge>
                            <Badge variant="outline" className="border-slate-200 text-slate-700">
                                {displayProfile.disabilityGrade}
                            </Badge>
                        </div>
                    </CardContent>
                </Card>

                {/* 就労実績 */}
                <Card className="border-0 shadow-lg">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-base flex items-center gap-2">
                            <Clock className="w-5 h-5 text-indigo-600" />
                            就労実績
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-emerald-50 rounded-xl p-4 text-center">
                                <div className="text-2xl font-bold text-emerald-600">{displayProfile.attendanceRate}%</div>
                                <div className="text-sm text-emerald-700">出勤率</div>
                            </div>
                            <div className="bg-blue-50 rounded-xl p-4 text-center">
                                <div className="text-2xl font-bold text-blue-600">{displayProfile.avgWorkHours}h</div>
                                <div className="text-sm text-blue-700">平均作業時間/日</div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* スキル */}
                <Card className="border-0 shadow-lg">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-base flex items-center gap-2">
                            <Briefcase className="w-5 h-5 text-indigo-600" />
                            スキル
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex gap-2 flex-wrap">
                            {displayProfile.skills.map(skill => (
                                <Badge key={skill} className="bg-slate-100 text-slate-700 hover:bg-slate-100">
                                    {skill}
                                </Badge>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* 強み */}
                <Card className="border-0 shadow-lg">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-base flex items-center gap-2">
                            <Heart className="w-5 h-5 text-pink-500" />
                            強み・得意なこと
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex gap-2 flex-wrap">
                            {displayProfile.strengths.map(strength => (
                                <Badge key={strength} className="bg-pink-50 text-pink-700 hover:bg-pink-50">
                                    <CheckCircle className="w-3 h-3 mr-1" />
                                    {strength}
                                </Badge>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* 職務経歴 */}
                <Card className="border-0 shadow-lg">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-base flex items-center gap-2">
                            <User className="w-5 h-5 text-indigo-600" />
                            職務経歴
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-slate-700">{displayProfile.workHistory}</p>
                    </CardContent>
                </Card>

                {/* スタッフコメント */}
                <Card className="border-0 shadow-lg">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-base">スタッフからの推薦コメント</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="bg-amber-50 rounded-xl p-4">
                            <p className="text-amber-800">{displayProfile.staffComment}</p>
                        </div>
                    </CardContent>
                </Card>

                <Separator />

                {/* 所属事業所 */}
                <div className="text-center text-sm text-slate-500 pb-4">
                    <p>所属事業所</p>
                    <p className="font-medium text-slate-700">{currentUser.facilityName}</p>
                    <p className="text-xs mt-2">
                        プロフィールの編集は事業所スタッフにご相談ください
                    </p>
                </div>
            </main>
        </div>
    )
}
