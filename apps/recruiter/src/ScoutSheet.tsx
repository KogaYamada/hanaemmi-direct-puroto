import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export default function ScoutSheet() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
            {/* Header */}
            <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-700 sticky top-0 z-50">
                <div className="max-w-6xl mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                                <span className="text-white font-bold text-lg">R</span>
                            </div>
                            <div>
                                <h1 className="text-xl font-bold text-slate-900 dark:text-white">ラクコ人材紹介サービス</h1>
                                <p className="text-xs text-slate-500">スカウトシート</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <Badge variant="outline" className="border-blue-500 text-blue-600">
                                候補者ID: RKC-2026-0042
                            </Badge>
                            <span className="text-sm text-slate-500">作成日: 2026年1月19日</span>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-6xl mx-auto px-6 py-8">
                {/* Alert Banner */}
                <div className="mb-8 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl">
                    <p className="text-sm text-blue-800 dark:text-blue-200">
                        📋 本資料は障害者雇用を検討する企業様向けのスカウト用資料です。
                    </p>
                </div>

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
                                        <AvatarFallback className="bg-white/20 text-white text-xl">山田</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <div className="text-2xl">山田 太郎</div>
                                        <div className="text-blue-100 text-sm font-normal">やまだ たろう</div>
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
                                                    <TableCell>28歳（1997年5月15日生）</TableCell>
                                                </TableRow>
                                                <TableRow>
                                                    <TableCell className="font-medium text-slate-500">住所</TableCell>
                                                    <TableCell>大阪府大阪市○○区</TableCell>
                                                </TableRow>
                                                <TableRow>
                                                    <TableCell className="font-medium text-slate-500">障害種別</TableCell>
                                                    <TableCell>
                                                        <Badge className="bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300">
                                                            精神障害（うつ病）
                                                        </Badge>
                                                    </TableCell>
                                                </TableRow>
                                                <TableRow>
                                                    <TableCell className="font-medium text-slate-500">等級</TableCell>
                                                    <TableCell>精神障害者保健福祉手帳 3級</TableCell>
                                                </TableRow>
                                            </TableBody>
                                        </Table>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-slate-700 dark:text-slate-300 mb-3">免許・資格</h4>
                                        <div className="flex flex-wrap gap-2">
                                            <Badge variant="secondary" className="bg-slate-100 dark:bg-slate-700">普通自動車免許（AT限定）</Badge>
                                            <Badge variant="secondary" className="bg-slate-100 dark:bg-slate-700">MOS Excel スペシャリスト</Badge>
                                            <Badge variant="secondary" className="bg-slate-100 dark:bg-slate-700">日商簿記3級</Badge>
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
                                        <div className="font-medium text-slate-900 dark:text-white">データ入力、軽作業、事務補助</div>
                                    </div>
                                    <div className="p-4 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-xl">
                                        <div className="text-xs text-slate-500 mb-1">希望労働時間</div>
                                        <div className="font-medium text-slate-900 dark:text-white">週20〜30時間</div>
                                    </div>
                                    <div className="p-4 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-xl">
                                        <div className="text-xs text-slate-500 mb-1">希望賃金</div>
                                        <div className="font-medium text-slate-900 dark:text-white">時給1,100円〜</div>
                                    </div>
                                    <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl">
                                        <div className="text-xs text-slate-500 mb-1">通勤</div>
                                        <div className="font-medium text-slate-900 dark:text-white">公共交通機関で60分以内</div>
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
                                    <div className="flex gap-4">
                                        <div className="w-2 bg-gradient-to-b from-blue-500 to-indigo-500 rounded-full"></div>
                                        <div className="flex-1">
                                            <div className="text-sm text-slate-500">2020年4月〜2022年3月</div>
                                            <div className="font-medium">株式会社○○（一般事務）</div>
                                            <div className="text-sm text-slate-500">※体調不良により退職</div>
                                        </div>
                                    </div>
                                    <div className="flex gap-4">
                                        <div className="w-2 bg-slate-300 rounded-full"></div>
                                        <div className="flex-1">
                                            <div className="text-sm text-slate-500">2022年6月〜2023年5月</div>
                                            <div className="font-medium text-slate-500">療養期間</div>
                                        </div>
                                    </div>
                                    <div className="flex gap-4">
                                        <div className="w-2 bg-gradient-to-b from-emerald-500 to-teal-500 rounded-full"></div>
                                        <div className="flex-1">
                                            <div className="text-sm text-slate-500">2023年6月〜現在</div>
                                            <div className="font-medium">就労継続支援A型事業所「ワークサポート大阪」</div>
                                            <Badge className="mt-1 bg-emerald-100 text-emerald-700">利用中</Badge>
                                        </div>
                                    </div>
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
                                            <li>• 診断名: うつ病（寛解傾向）</li>
                                            <li>• 発症時期: 2021年頃</li>
                                            <li>• 現在の状態: 服薬により安定。日常生活に支障なし。</li>
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-slate-700 dark:text-slate-300 mb-2">通院状況</h4>
                                        <ul className="space-y-1 text-sm text-slate-600 dark:text-slate-400">
                                            <li>• 月1回の定期通院（土曜日対応可能なクリニック）</li>
                                            <li>• 服薬: 抗うつ薬を朝1回</li>
                                        </ul>
                                    </div>
                                </div>
                                <Separator />
                                <div>
                                    <h4 className="font-semibold text-slate-700 dark:text-slate-300 mb-2">配慮事項</h4>
                                    <div className="flex flex-wrap gap-2">
                                        <Badge className="bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300">
                                            急な予定変更は事前連絡
                                        </Badge>
                                        <Badge className="bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300">
                                            こまめな休憩が必要
                                        </Badge>
                                        <Badge className="bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300">
                                            静かな環境での作業
                                        </Badge>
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
                                    事業所での2年間の訓練を通じて、体調管理と作業スキルの両方が安定してきました。特にデータ入力作業では正確性を評価いただいており、この経験を活かして一般企業で働きたいと考えています。将来的には週30時間以上の勤務を目指しています。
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
                                <CardDescription className="text-emerald-100">直近6ヶ月: 2025年7月〜2025年12月</CardDescription>
                            </CardHeader>
                            <CardContent className="p-6">
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    <div className="text-center p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
                                        <div className="text-3xl font-bold text-emerald-600">94.2%</div>
                                        <div className="text-sm text-slate-500">出勤率</div>
                                        <Badge className="mt-2 bg-emerald-500">◎ 優秀</Badge>
                                    </div>
                                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                                        <div className="text-3xl font-bold text-blue-600">5.2h</div>
                                        <div className="text-sm text-slate-500">平均通所時間/日</div>
                                        <Badge className="mt-2 bg-blue-500">○ 良好</Badge>
                                    </div>
                                    <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
                                        <div className="text-3xl font-bold text-purple-600">2回</div>
                                        <div className="text-sm text-slate-500">遅刻回数</div>
                                        <Badge className="mt-2 bg-purple-500">◎ 優秀</Badge>
                                    </div>
                                    <div className="text-center p-4 bg-amber-50 dark:bg-amber-900/20 rounded-xl">
                                        <div className="text-3xl font-bold text-amber-600">3回</div>
                                        <div className="text-sm text-slate-500">早退回数</div>
                                        <Badge className="mt-2 bg-amber-500">○ 良好</Badge>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Attendance Heatmap */}
                        <Card className="border-0 shadow-lg">
                            <CardHeader>
                                <CardTitle className="text-lg">勤怠ヒートマップ（2025年12月）</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="overflow-x-auto">
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead className="w-20"></TableHead>
                                                <TableHead className="text-center">月</TableHead>
                                                <TableHead className="text-center">火</TableHead>
                                                <TableHead className="text-center">水</TableHead>
                                                <TableHead className="text-center">木</TableHead>
                                                <TableHead className="text-center">金</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            <TableRow>
                                                <TableCell className="font-medium text-sm">第1週</TableCell>
                                                {[1, 2, 3, 4, 5].map(i => (
                                                    <TableCell key={i} className="text-center">
                                                        <div className="w-10 h-10 mx-auto bg-emerald-500 rounded-lg flex items-center justify-center text-white font-bold">●</div>
                                                    </TableCell>
                                                ))}
                                            </TableRow>
                                            <TableRow>
                                                <TableCell className="font-medium text-sm">第2週</TableCell>
                                                <TableCell className="text-center"><div className="w-10 h-10 mx-auto bg-emerald-500 rounded-lg flex items-center justify-center text-white font-bold">●</div></TableCell>
                                                <TableCell className="text-center"><div className="w-10 h-10 mx-auto bg-emerald-500 rounded-lg flex items-center justify-center text-white font-bold">●</div></TableCell>
                                                <TableCell className="text-center"><div className="w-10 h-10 mx-auto bg-amber-500 rounded-lg flex items-center justify-center text-white font-bold">△</div></TableCell>
                                                <TableCell className="text-center"><div className="w-10 h-10 mx-auto bg-emerald-500 rounded-lg flex items-center justify-center text-white font-bold">●</div></TableCell>
                                                <TableCell className="text-center"><div className="w-10 h-10 mx-auto bg-emerald-500 rounded-lg flex items-center justify-center text-white font-bold">●</div></TableCell>
                                            </TableRow>
                                            <TableRow>
                                                <TableCell className="font-medium text-sm">第3週</TableCell>
                                                {[1, 2, 3, 4, 5].map(i => (
                                                    <TableCell key={i} className="text-center">
                                                        <div className="w-10 h-10 mx-auto bg-emerald-500 rounded-lg flex items-center justify-center text-white font-bold">●</div>
                                                    </TableCell>
                                                ))}
                                            </TableRow>
                                            <TableRow>
                                                <TableCell className="font-medium text-sm">第4週</TableCell>
                                                <TableCell className="text-center"><div className="w-10 h-10 mx-auto bg-emerald-500 rounded-lg flex items-center justify-center text-white font-bold">●</div></TableCell>
                                                <TableCell className="text-center"><div className="w-10 h-10 mx-auto bg-red-500 rounded-lg flex items-center justify-center text-white font-bold">×</div></TableCell>
                                                <TableCell className="text-center"><div className="w-10 h-10 mx-auto bg-emerald-500 rounded-lg flex items-center justify-center text-white font-bold">●</div></TableCell>
                                                <TableCell className="text-center"><div className="w-10 h-10 mx-auto bg-emerald-500 rounded-lg flex items-center justify-center text-white font-bold">●</div></TableCell>
                                                <TableCell className="text-center"><div className="w-10 h-10 mx-auto bg-emerald-500 rounded-lg flex items-center justify-center text-white font-bold">●</div></TableCell>
                                            </TableRow>
                                        </TableBody>
                                    </Table>
                                </div>
                                <div className="flex justify-center gap-6 mt-4 text-sm">
                                    <div className="flex items-center gap-2"><div className="w-4 h-4 bg-emerald-500 rounded"></div>通常出勤</div>
                                    <div className="flex items-center gap-2"><div className="w-4 h-4 bg-amber-500 rounded"></div>遅刻/早退</div>
                                    <div className="flex items-center gap-2"><div className="w-4 h-4 bg-red-500 rounded"></div>欠席</div>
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
                                        <TableRow>
                                            <TableCell className="font-medium">データ入力（Excel）</TableCell>
                                            <TableCell><Badge variant="outline">PC作業</Badge></TableCell>
                                            <TableCell>18ヶ月</TableCell>
                                            <TableCell>
                                                <div className="flex gap-1">
                                                    {[1, 2, 3, 4, 5].map(i => (
                                                        <span key={i} className="text-yellow-500">★</span>
                                                    ))}
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableCell className="font-medium">書類封入・発送</TableCell>
                                            <TableCell><Badge variant="outline">軽作業</Badge></TableCell>
                                            <TableCell>12ヶ月</TableCell>
                                            <TableCell>
                                                <div className="flex gap-1">
                                                    {[1, 2, 3, 4].map(i => (
                                                        <span key={i} className="text-yellow-500">★</span>
                                                    ))}
                                                    <span className="text-slate-300">☆</span>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableCell className="font-medium">検品・仕分け</TableCell>
                                            <TableCell><Badge variant="outline">軽作業</Badge></TableCell>
                                            <TableCell>6ヶ月</TableCell>
                                            <TableCell>
                                                <div className="flex gap-1">
                                                    {[1, 2, 3].map(i => (
                                                        <span key={i} className="text-yellow-500">★</span>
                                                    ))}
                                                    {[1, 2].map(i => (
                                                        <span key={i} className="text-slate-300">☆</span>
                                                    ))}
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableCell className="font-medium">清掃</TableCell>
                                            <TableCell><Badge variant="outline">施設管理</Badge></TableCell>
                                            <TableCell>18ヶ月</TableCell>
                                            <TableCell>
                                                <div className="flex gap-1">
                                                    {[1, 2, 3, 4].map(i => (
                                                        <span key={i} className="text-yellow-500">★</span>
                                                    ))}
                                                    <span className="text-slate-300">☆</span>
                                                </div>
                                            </TableCell>
                                        </TableRow>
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
                                {[
                                    { month: '2025年7月', hours: 85, max: 110 },
                                    { month: '2025年8月', hours: 92, max: 110 },
                                    { month: '2025年9月', hours: 98, max: 110 },
                                    { month: '2025年10月', hours: 96, max: 110 },
                                    { month: '2025年11月', hours: 102, max: 110 },
                                    { month: '2025年12月', hours: 95, max: 110 },
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-4">
                                        <div className="w-24 text-sm text-slate-500">{item.month}</div>
                                        <div className="flex-1">
                                            <Progress value={(item.hours / item.max) * 100} className="h-6" />
                                        </div>
                                        <div className="w-16 text-right font-medium">{item.hours}時間</div>
                                    </div>
                                ))}
                                <div className="text-center text-sm text-slate-500 mt-4">
                                    平均作業時間: <span className="font-bold text-emerald-600">94.7時間/月</span>（約4.5時間/日）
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
                                        <li className="flex items-start gap-2">
                                            <span className="text-emerald-500">✓</span>
                                            <span>決められた手順に従った正確な作業</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-emerald-500">✓</span>
                                            <span>黙々と集中して取り組む反復作業</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-emerald-500">✓</span>
                                            <span>報告・連絡・相談の基本的なコミュニケーション</span>
                                        </li>
                                    </ul>
                                </CardContent>
                            </Card>

                            <Card className="border-0 shadow-lg">
                                <CardHeader className="bg-gradient-to-r from-amber-500 to-orange-500 text-white">
                                    <CardTitle className="text-lg">⚠️ 苦手なこと</CardTitle>
                                </CardHeader>
                                <CardContent className="p-6">
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-2">
                                            <span className="text-amber-500">△</span>
                                            <span>複数タスクの同時進行（マルチタスク）</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-amber-500">△</span>
                                            <span>急な予定変更への対応</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-amber-500">△</span>
                                            <span>大人数での会議やディスカッション</span>
                                        </li>
                                    </ul>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Aptitude Radar */}
                        <Card className="border-0 shadow-lg">
                            <CardHeader>
                                <CardTitle className="text-lg">就労適性（アセスメント結果）</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid md:grid-cols-2 gap-8">
                                    {/* Simple visual representation */}
                                    <div className="flex flex-col items-center justify-center p-6">
                                        <div className="relative w-48 h-48">
                                            <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 rounded-full"></div>
                                            <div className="absolute inset-4 bg-gradient-to-br from-blue-200 to-indigo-200 dark:from-blue-800/30 dark:to-indigo-800/30 rounded-full"></div>
                                            <div className="absolute inset-8 bg-gradient-to-br from-blue-300 to-indigo-300 dark:from-blue-700/30 dark:to-indigo-700/30 rounded-full"></div>
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <div className="text-center">
                                                    <div className="text-2xl font-bold text-blue-600">事務・PC</div>
                                                    <div className="text-4xl">◎</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>分野</TableHead>
                                                    <TableHead>適性</TableHead>
                                                    <TableHead>コメント</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                <TableRow>
                                                    <TableCell className="font-medium">事務・PC作業</TableCell>
                                                    <TableCell><Badge className="bg-emerald-500">◎</Badge></TableCell>
                                                    <TableCell className="text-sm">Excel操作に習熟。入力速度・正確性ともに高い</TableCell>
                                                </TableRow>
                                                <TableRow>
                                                    <TableCell className="font-medium">軽作業</TableCell>
                                                    <TableCell><Badge className="bg-blue-500">○</Badge></TableCell>
                                                    <TableCell className="text-sm">検品・梱包など定型作業に向いている</TableCell>
                                                </TableRow>
                                                <TableRow>
                                                    <TableCell className="font-medium">製造・加工</TableCell>
                                                    <TableCell><Badge className="bg-amber-500">△</Badge></TableCell>
                                                    <TableCell className="text-sm">立ち仕事が長時間続くと疲労が出やすい</TableCell>
                                                </TableRow>
                                                <TableRow>
                                                    <TableCell className="font-medium">対人サービス</TableCell>
                                                    <TableCell><Badge className="bg-amber-500">△</Badge></TableCell>
                                                    <TableCell className="text-sm">1対1の対応は可能だが、接客業務は負担大</TableCell>
                                                </TableRow>
                                            </TableBody>
                                        </Table>
                                    </div>
                                </div>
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
                                        <TableRow>
                                            <TableCell className="font-medium">疲労が見える時</TableCell>
                                            <TableCell>「少し休憩しましょうか」と声をかける。本人は無理しがちなので、周囲からの提案が有効</TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableCell className="font-medium">ミスをした時</TableCell>
                                            <TableCell>責めずに「次はこうしましょう」と具体的な改善策を伝える</TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableCell className="font-medium">パニック時</TableCell>
                                            <TableCell>静かな場所に移動させ、5〜10分程度落ち着く時間を確保</TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableCell className="font-medium">体調不良の訴え</TableCell>
                                            <TableCell>無理をさせず、早退または休憩を促す。事業所への連絡も可</TableCell>
                                        </TableRow>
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
                                    <p className="mb-4">
                                        山田さんは入所当初は週3日・3時間程度の利用からスタートしましたが、現在は週5日・5時間以上の安定した通所ができるようになりました。特にデータ入力作業においては、ミスが非常に少なく、他の利用者さんのお手本になっています。
                                    </p>
                                    <p className="mb-4">
                                        コミュニケーション面でも、最初は自分から話しかけることが苦手でしたが、今では困ったことがあれば自分から職員に相談できるようになりました。真面目で責任感が強く、与えられた仕事は最後までやり遂げる姿勢があります。
                                    </p>
                                    <p>
                                        配慮事項を適切に設定いただければ、企業様にとって貴重な戦力になると確信しています。
                                    </p>
                                </blockquote>
                                <div className="mt-4 text-right text-sm text-slate-500">
                                    就労継続支援A型事業所「ワークサポート大阪」<br />
                                    サービス管理責任者 佐藤 花子
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>

                {/* Contact Footer */}
                <Card className="mt-8 border-0 shadow-lg bg-gradient-to-r from-slate-800 to-slate-900 text-white overflow-hidden">
                    <CardContent className="p-8">
                        <div className="text-center">
                            <h3 className="text-xl font-bold mb-2">お問い合わせ</h3>
                            <p className="text-slate-300 mb-6">本候補者にご興味をお持ちの企業様は、下記までご連絡ください。</p>
                            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                                <div className="flex items-center gap-2">
                                    <span>📧</span>
                                    <a href="mailto:career@rakuco.jp" className="text-blue-400 hover:underline">career@rakuco.jp</a>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span>📞</span>
                                    <span>06-XXXX-XXXX</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span>👤</span>
                                    <span>担当: 人材紹介チーム</span>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </main>
        </div>
    )
}
