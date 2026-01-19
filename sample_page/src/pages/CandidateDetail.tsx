import { useParams, Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { candidates, getAnonymousName, getAnonymousLocation, anonymizeCompanyName, type Candidate } from '@/data/candidates'

export default function CandidateDetail() {
    const { id } = useParams<{ id: string }>()
    const candidate = candidates.find(c => c.id === id)

    if (!candidate) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Card className="p-8 text-center">
                    <h2 className="text-xl font-bold mb-4">候補者が見つかりません</h2>
                    <Link to="/">
                        <Button>一覧に戻る</Button>
                    </Link>
                </Card>
            </div>
        )
    }

    const anonymousName = getAnonymousName(candidate)
    const initial = candidate.lastNameKana.charAt(0).toUpperCase()

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
            {/* Header */}
            <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-700 sticky top-0 z-50">
                <div className="max-w-6xl mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Link to="/" className="text-slate-500 hover:text-slate-700 transition-colors">
                                ← 一覧に戻る
                            </Link>
                        </div>
                        <div className="flex items-center gap-4">
                            <Badge variant="outline" className="border-blue-500 text-blue-600">
                                候補者ID: {candidate.id}
                            </Badge>
                            <span className="text-sm text-slate-500">作成日: {candidate.createdAt}</span>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-6xl mx-auto px-6 py-8">
                {/* Privacy Notice */}
                <div className="mb-6 p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl">
                    <p className="text-sm text-amber-800 dark:text-amber-200">
                        🔒 プライバシー保護のため、氏名・詳細住所は伏せられています。スカウト後、応募があった場合に開示されます。
                    </p>
                </div>

                {/* Scout CTA */}
                <Card className="mb-6 border-0 shadow-lg bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
                    <CardContent className="p-6 flex items-center justify-between">
                        <div>
                            <h3 className="text-lg font-bold">この候補者に興味がありますか？</h3>
                            <p className="text-blue-100 text-sm">スカウトを送って面談の機会を作りましょう</p>
                        </div>
                        <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
                            📩 スカウトを送る
                        </Button>
                    </CardContent>
                </Card>

                <Tabs defaultValue="resume" className="space-y-6">
                    <TabsList className="grid w-full grid-cols-3 h-14 bg-white dark:bg-slate-800 shadow-sm">
                        <TabsTrigger value="resume" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-indigo-500 data-[state=active]:text-white text-base">
                            ① 履歴書・職務経歴書
                        </TabsTrigger>
                        <TabsTrigger value="performance" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500 data-[state=active]:to-teal-500 data-[state=active]:text-white text-base">
                            ② 就労実績シート
                        </TabsTrigger>
                        <TabsTrigger value="detail" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-500 data-[state=active]:text-white text-base">
                            ③ 詳細シート
                        </TabsTrigger>
                    </TabsList>

                    {/* Tab 1: Resume */}
                    <TabsContent value="resume" className="space-y-6">
                        {/* Basic Info */}
                        <Card className="overflow-hidden border-0 shadow-lg">
                            <CardHeader className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white">
                                <CardTitle className="flex items-center gap-3">
                                    <Avatar className="h-16 w-16 border-2 border-white/30">
                                        <AvatarFallback className="bg-white/20 text-white text-xl">{initial}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <div className="text-2xl">{anonymousName}</div>
                                        <div className="text-blue-100 text-sm font-normal">
                                            {candidate.age}歳 / {candidate.gender}
                                        </div>
                                    </div>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <h4 className="font-semibold text-slate-700 dark:text-slate-300 mb-3">基本情報</h4>
                                        <Table>
                                            <TableBody>
                                                <TableRow>
                                                    <TableCell className="font-medium text-slate-500 w-28">年齢</TableCell>
                                                    <TableCell>{candidate.age}歳</TableCell>
                                                </TableRow>
                                                <TableRow>
                                                    <TableCell className="font-medium text-slate-500">居住エリア</TableCell>
                                                    <TableCell>{getAnonymousLocation(candidate)}</TableCell>
                                                </TableRow>
                                                <TableRow>
                                                    <TableCell className="font-medium text-slate-500">障害種別</TableCell>
                                                    <TableCell>
                                                        <Badge className="bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300">
                                                            {candidate.disabilityType}
                                                        </Badge>
                                                    </TableCell>
                                                </TableRow>
                                                <TableRow>
                                                    <TableCell className="font-medium text-slate-500">等級</TableCell>
                                                    <TableCell>{candidate.disabilityGrade}</TableCell>
                                                </TableRow>
                                            </TableBody>
                                        </Table>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-slate-700 dark:text-slate-300 mb-3">免許・資格</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {candidate.certifications.map((cert, i) => (
                                                <Badge key={i} variant="secondary" className="bg-slate-100 dark:bg-slate-700">{cert}</Badge>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Preferences */}
                        <Card className="border-0 shadow-lg">
                            <CardHeader>
                                <CardTitle className="text-lg">本人の希望</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                                    <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl">
                                        <div className="text-xs text-slate-500 mb-1">希望業務</div>
                                        <div className="font-medium text-slate-900 dark:text-white">{candidate.desiredJobs.join('、')}</div>
                                    </div>
                                    <div className="p-4 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-xl">
                                        <div className="text-xs text-slate-500 mb-1">希望労働時間</div>
                                        <div className="font-medium text-slate-900 dark:text-white">{candidate.desiredHours}</div>
                                    </div>
                                    <div className="p-4 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-xl">
                                        <div className="text-xs text-slate-500 mb-1">希望賃金</div>
                                        <div className="font-medium text-slate-900 dark:text-white">{candidate.desiredWage}</div>
                                    </div>
                                    <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl">
                                        <div className="text-xs text-slate-500 mb-1">通勤</div>
                                        <div className="font-medium text-slate-900 dark:text-white">{candidate.commute}</div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Career History */}
                        <Card className="border-0 shadow-lg">
                            <CardHeader>
                                <CardTitle className="text-lg">経歴</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {candidate.careerHistory.map((career, i) => (
                                        <div key={i} className="flex gap-4">
                                            <div className={`w-2 rounded-full ${career.isCurrent ? 'bg-gradient-to-b from-emerald-500 to-teal-500' : 'bg-slate-300'}`}></div>
                                            <div className="flex-1">
                                                <div className="text-sm text-slate-500">{career.period}</div>
                                                <div className="font-medium">{anonymizeCompanyName(career.content)}</div>
                                                {career.note && <div className="text-sm text-slate-500">※{career.note}</div>}
                                                {career.isCurrent && <Badge className="mt-1 bg-emerald-100 text-emerald-700">利用中</Badge>}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Disability Info */}
                        <Card className="border-0 shadow-lg">
                            <CardHeader>
                                <CardTitle className="text-lg">障害について</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <h4 className="font-semibold text-slate-700 dark:text-slate-300 mb-2">障害の詳細</h4>
                                        <ul className="space-y-1 text-sm text-slate-600 dark:text-slate-400">
                                            <li>• 診断名: {candidate.disabilityInfo.diagnosis}</li>
                                            <li>• 発症時期: {candidate.disabilityInfo.onset}</li>
                                            <li>• 現在の状態: {candidate.disabilityInfo.currentState}</li>
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-slate-700 dark:text-slate-300 mb-2">通院状況</h4>
                                        <ul className="space-y-1 text-sm text-slate-600 dark:text-slate-400">
                                            <li>• {candidate.hospitalVisit.frequency}</li>
                                            <li>• 服薬: {candidate.hospitalVisit.medication}</li>
                                        </ul>
                                    </div>
                                </div>
                                <Separator />
                                <div>
                                    <h4 className="font-semibold text-slate-700 dark:text-slate-300 mb-2">配慮事項</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {candidate.accommodations.map((item, i) => (
                                            <Badge key={i} className="bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300">
                                                {item}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Motivation */}
                        <Card className="border-0 shadow-lg bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-800 dark:to-blue-900/20">
                            <CardHeader>
                                <CardTitle className="text-lg">志望動機</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                                    {candidate.motivation}
                                </p>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Tab 2: Performance */}
                    <TabsContent value="performance" className="space-y-6">
                        {/* Attendance Summary */}
                        <Card className="border-0 shadow-lg overflow-hidden">
                            <CardHeader className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white">
                                <CardTitle>勤怠サマリー</CardTitle>
                                <CardDescription className="text-emerald-100">直近6ヶ月</CardDescription>
                            </CardHeader>
                            <CardContent className="p-6">
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    <div className="text-center p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
                                        <div className="text-3xl font-bold text-emerald-600">{candidate.attendanceRate}%</div>
                                        <div className="text-sm text-slate-500">出勤率</div>
                                        <Badge className="mt-2 bg-emerald-500">{candidate.attendanceRate >= 95 ? '◎ 優秀' : candidate.attendanceRate >= 85 ? '○ 良好' : '△'}</Badge>
                                    </div>
                                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                                        <div className="text-3xl font-bold text-blue-600">{candidate.avgWorkHours}h</div>
                                        <div className="text-sm text-slate-500">平均作業時間/日</div>
                                        <Badge className="mt-2 bg-blue-500">○ 良好</Badge>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Work Skills */}
                        <Card className="border-0 shadow-lg">
                            <CardHeader>
                                <CardTitle className="text-lg">作業スキル一覧</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>作業名</TableHead>
                                            <TableHead>カテゴリ</TableHead>
                                            <TableHead>経験期間</TableHead>
                                            <TableHead>習熟度</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {candidate.skills.map((skill, i) => (
                                            <TableRow key={i}>
                                                <TableCell className="font-medium">{skill.name}</TableCell>
                                                <TableCell><Badge variant="outline">{skill.category}</Badge></TableCell>
                                                <TableCell>{skill.months}ヶ月</TableCell>
                                                <TableCell>
                                                    <div className="flex gap-1">
                                                        {Array.from({ length: 5 }).map((_, j) => (
                                                            <span key={j} className={j < skill.level ? 'text-yellow-500' : 'text-slate-300'}>★</span>
                                                        ))}
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>

                        {/* Work Hours Chart */}
                        <Card className="border-0 shadow-lg">
                            <CardHeader>
                                <CardTitle className="text-lg">作業時間実績（月別推移）</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {candidate.monthlyWorkHours.map((item, i) => (
                                    <div key={i} className="flex items-center gap-4">
                                        <div className="w-24 text-sm text-slate-500">{item.month}</div>
                                        <div className="flex-1">
                                            <Progress value={(item.hours / 160) * 100} className="h-6" />
                                        </div>
                                        <div className="w-16 text-right font-medium">{item.hours}時間</div>
                                    </div>
                                ))}
                                <div className="text-center text-sm text-slate-500 mt-4">
                                    平均作業時間: <span className="font-bold text-emerald-600">
                                        {Math.round(candidate.monthlyWorkHours.reduce((a, b) => a + b.hours, 0) / candidate.monthlyWorkHours.length)}時間/月
                                    </span>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Tab 3: Detail */}
                    <TabsContent value="detail" className="space-y-6">
                        {/* Strengths/Weaknesses */}
                        <div className="grid md:grid-cols-2 gap-6">
                            <Card className="border-0 shadow-lg">
                                <CardHeader className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white">
                                    <CardTitle className="text-lg">💪 得意なこと</CardTitle>
                                </CardHeader>
                                <CardContent className="p-6">
                                    <ul className="space-y-3">
                                        {candidate.strengths.map((item, i) => (
                                            <li key={i} className="flex items-start gap-2">
                                                <span className="text-emerald-500">✓</span>
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                            </Card>

                            <Card className="border-0 shadow-lg">
                                <CardHeader className="bg-gradient-to-r from-amber-500 to-orange-500 text-white">
                                    <CardTitle className="text-lg">⚠️ 苦手なこと</CardTitle>
                                </CardHeader>
                                <CardContent className="p-6">
                                    <ul className="space-y-3">
                                        {candidate.weaknesses.map((item, i) => (
                                            <li key={i} className="flex items-start gap-2">
                                                <span className="text-amber-500">△</span>
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Aptitude */}
                        <Card className="border-0 shadow-lg">
                            <CardHeader>
                                <CardTitle className="text-lg">就労適性（アセスメント結果）</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>分野</TableHead>
                                            <TableHead>適性</TableHead>
                                            <TableHead>コメント</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {candidate.aptitude.map((item, i) => (
                                            <TableRow key={i}>
                                                <TableCell className="font-medium">{item.field}</TableCell>
                                                <TableCell>
                                                    <Badge className={item.rating === '◎' ? 'bg-emerald-500' : item.rating === '○' ? 'bg-blue-500' : 'bg-amber-500'}>
                                                        {item.rating}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="text-sm">{item.comment}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>

                        {/* Trouble Guide */}
                        <Card className="border-0 shadow-lg">
                            <CardHeader>
                                <CardTitle className="text-lg">トラブル対応ガイド</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-40">状況</TableHead>
                                            <TableHead>対応方法</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {candidate.troubleGuide.map((item, i) => (
                                            <TableRow key={i}>
                                                <TableCell className="font-medium">{item.situation}</TableCell>
                                                <TableCell>{item.response}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>

                        {/* Staff Recommendation */}
                        <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
                            <CardHeader>
                                <CardTitle className="text-lg flex items-center gap-2">
                                    <span>📝</span> スタッフ推薦コメント
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <blockquote className="border-l-4 border-purple-500 pl-4 italic text-slate-700 dark:text-slate-300">
                                    {candidate.staffComment.split('\n\n').map((paragraph, i) => (
                                        <p key={i} className="mb-4">{paragraph}</p>
                                    ))}
                                </blockquote>
                                <div className="mt-4 text-right text-sm text-slate-500">
                                    {candidate.facilityName}<br />
                                    {candidate.staffTitle} {candidate.staffName}
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>

                {/* Bottom Scout CTA */}
                <Card className="mt-8 border-0 shadow-lg bg-gradient-to-r from-slate-800 to-slate-900 text-white overflow-hidden">
                    <CardContent className="p-8">
                        <div className="text-center">
                            <h3 className="text-xl font-bold mb-2">この候補者に興味がありますか？</h3>
                            <p className="text-slate-300 mb-6">スカウトを送って、採用の第一歩を踏み出しましょう</p>
                            <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                                <Button size="lg" className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600">
                                    📩 スカウトを送る
                                </Button>
                                <Link to="/">
                                    <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-slate-900">
                                        他の候補者を見る
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </main>
        </div>
    )
}
