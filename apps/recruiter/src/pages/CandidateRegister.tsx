import React, { useState, useRef } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Upload, FileText, CheckCircle2, Loader2, Wand2, ArrowLeft } from "lucide-react"
import { Link, useNavigate } from 'react-router-dom'
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"

export const CandidateRegister: React.FC = () => {
    const navigate = useNavigate()
    const [isAnalyzing, setIsAnalyzing] = useState(false)
    const [isAnalyzed, setIsAnalyzed] = useState(false)
    const [uploadedFiles, setUploadedFiles] = useState<string[]>([])

    // Form States (Pre-filled by AI)
    const [basicInfo, setBasicInfo] = useState({
        lastName: '', firstName: '', age: '', gender: '',
        prefecture: '', city: '',
        disabilityType: '', disabilityGrade: ''
    })
    const [motivation, setMotivation] = useState('')
    const [staffComment, setStaffComment] = useState('')

    const fileInputRef = useRef<HTMLInputElement>(null)

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            const newFiles = Array.from(e.target.files).map(f => f.name)
            setUploadedFiles(prev => [...prev, ...newFiles])

            // Simulate AI Analysis
            setIsAnalyzing(true)
            setTimeout(() => {
                setIsAnalyzing(false)
                setIsAnalyzed(true)
                // Mock AI Data
                setBasicInfo({
                    lastName: '佐藤', firstName: '一郎',
                    age: '32', gender: '男性',
                    prefecture: '大阪府', city: '大阪市北区',
                    disabilityType: '精神障害', disabilityGrade: '2級'
                })
                setStaffComment('非常に真面目で、コツコツとした作業が得意です。')
            }, 2000)
        }
    }

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault()
        e.stopPropagation()
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            const newFiles = Array.from(e.dataTransfer.files).map(f => f.name)
            setUploadedFiles(prev => [...prev, ...newFiles])
            // Simulate AI Analysis (same as above for demo)
            setIsAnalyzing(true)
            setTimeout(() => {
                setIsAnalyzing(false)
                setIsAnalyzed(true)
                setBasicInfo({
                    lastName: '佐藤', firstName: '一郎',
                    age: '32', gender: '男性',
                    prefecture: '大阪府', city: '大阪市北区',
                    disabilityType: '精神障害', disabilityGrade: '2級'
                })
                setStaffComment('非常に真面目で、コツコツとした作業が得意です。')
            }, 2000)
        }
    }

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault()
        e.stopPropagation()
    }

    return (
        <div className="min-h-screen bg-slate-50 pb-20">
            <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
                <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link to="/" className="text-slate-500 hover:text-slate-800 transition-colors">
                            <ArrowLeft className="w-5 h-5" />
                        </Link>
                        <h1 className="text-xl font-bold text-slate-800">求職者登録</h1>
                    </div>
                </div>
            </header>

            <main className="max-w-3xl mx-auto px-4 py-8 space-y-8">

                {/* 1. Basic Info (Name) */}
                <section>
                    <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                        <span className="bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">1</span>
                        求職者情報
                    </h2>
                    <Card>
                        <CardContent className="p-6">
                            <div className="space-y-4">
                                <Label className="text-base">氏名 <span className="text-red-500">*</span></Label>
                                <div className="flex gap-4">
                                    <div className="flex-1 space-y-2">
                                        <Input
                                            value={basicInfo.lastName}
                                            onChange={e => setBasicInfo({ ...basicInfo, lastName: e.target.value })}
                                            placeholder="姓"
                                            className="text-lg py-6"
                                        />
                                    </div>
                                    <div className="flex-1 space-y-2">
                                        <Input
                                            value={basicInfo.firstName}
                                            onChange={e => setBasicInfo({ ...basicInfo, firstName: e.target.value })}
                                            placeholder="名"
                                            className="text-lg py-6"
                                        />
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </section>

                {/* 2. File Upload Section */}
                <section>
                    <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                        <span className="bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">2</span>
                        帳票アップロード
                    </h2>

                    <div className="mb-4 bg-blue-50 border border-blue-100 rounded-lg p-4">
                        <p className="text-sm text-blue-800 font-bold mb-2">以下の書類をアップロードしてください（AIが自動で情報を抽出します）</p>
                        <div className="grid grid-cols-2 gap-2 text-sm text-slate-600">
                            <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-500" /> フェイスシート</div>
                            <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-500" /> アセスメントシート</div>
                            <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-500" /> 個別支援計画</div>
                            <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-500" /> 実績記録票</div>
                            <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-500" /> 支援記録</div>
                            <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-500" /> 作業記録</div>
                        </div>
                    </div>

                    <Card
                        className={`border-2 border-dashed transition-colors ${isAnalyzed ? 'border-emerald-400 bg-emerald-50/30' : 'border-slate-300 hover:border-blue-400 bg-white'}`}
                        onDrop={handleDrop}
                        onDragOver={handleDragOver}
                    >
                        <CardContent className="flex flex-col items-center justify-center py-12 text-center cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                            <input
                                type="file"
                                ref={fileInputRef}
                                className="hidden"
                                multiple
                                onChange={handleFileChange}
                                accept=".pdf,.xlsx,.docx,.jpg,.png"
                            />

                            {isAnalyzing ? (
                                <div className="space-y-4">
                                    <Loader2 className="w-12 h-12 text-blue-600 animate-spin mx-auto" />
                                    <div className="text-lg font-semibold text-blue-600">AI解析中...</div>
                                    <p className="text-slate-500">書類から情報を抽出しています</p>
                                </div>
                            ) : isAnalyzed ? (
                                <div className="space-y-4">
                                    <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                                    <div className="text-lg font-semibold text-emerald-600">解析完了</div>
                                    <p className="text-emerald-600/80">情報が自動入力されました</p>
                                    <div className="flex flex-wrap gap-2 justify-center mt-4">
                                        {uploadedFiles.map((f, i) => (
                                            <Badge key={i} variant="secondary" className="bg-white border-emerald-200">
                                                <FileText className="w-3 h-3 mr-1" /> {f}
                                            </Badge>
                                        ))}
                                    </div>
                                    <Button size="sm" variant="outline" className="mt-2" onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click() }}>
                                        ファイルを追加
                                    </Button>
                                </div>
                            ) : (
                                <div className="space-y-4 group">
                                    <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                                        <Upload className="w-8 h-8 text-blue-600" />
                                    </div>
                                    <div>
                                        <div className="text-lg font-semibold text-slate-700">ファイルをドラッグ＆ドロップ</div>
                                        <p className="text-sm text-slate-500 mt-1">または カチッとしてファイルを選択</p>
                                    </div>
                                    <div className="text-xs text-slate-400">
                                        対応形式: PDF, Excel, Word, 画像
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </section>

                {/* 3. AI Analyzed Data & Forms */}
                {isAnalyzed && (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">

                        {/* Auto-filled Details (Summary) */}
                        <section>
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                                    <span className="bg-emerald-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">✓</span>
                                    解析された詳細情報
                                </h2>
                                <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200 gap-1">
                                    <Wand2 className="w-3 h-3" /> AI自動入力済み
                                </Badge>
                            </div>

                            <Card className="bg-slate-50/50">
                                <CardContent className="p-6 space-y-6">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label>年齢 / 性別</Label>
                                            <div className="flex gap-2">
                                                <Input value={basicInfo.age} className="w-20" />
                                                <Select value={basicInfo.gender}>
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="性別" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="男性">男性</SelectItem>
                                                        <SelectItem value="女性">女性</SelectItem>
                                                        <SelectItem value="その他">その他</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <Label>住所</Label>
                                            <div className="flex gap-2">
                                                <Input value={basicInfo.prefecture} className="w-32" />
                                                <Input value={basicInfo.city} className="flex-1" />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label>障害種別</Label>
                                            <Input value={basicInfo.disabilityType} />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>等級</Label>
                                            <Input value={basicInfo.disabilityGrade} />
                                        </div>
                                    </div>

                                    <div className="p-4 bg-white rounded-lg border border-slate-200 space-y-2">
                                        <div className="flex justify-between items-center">
                                            <Label className="text-slate-500">抽出されたデータ</Label>
                                            <span className="text-xs text-emerald-600 font-medium">変更可能です</span>
                                        </div>
                                        <div className="flex flex-wrap gap-4 text-sm">
                                            <div>
                                                <span className="text-slate-400 mr-2">出勤率:</span>
                                                <span className="font-bold">94.2%</span>
                                            </div>
                                            <div>
                                                <span className="text-slate-400 mr-2">平均作業時間:</span>
                                                <span className="font-bold">5.2h / 日</span>
                                            </div>
                                            <div>
                                                <span className="text-slate-400 mr-2">配慮事項:</span>
                                                <span>静かな環境, 休憩多め, 筆談推奨</span>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </section>

                        {/* 4. Motivation */}
                        <section>
                            <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                                <span className="bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">3</span>
                                志望動機
                            </h2>
                            <Card>
                                <CardContent className="p-6 space-y-2">
                                    <div className="flex items-center justify-between">
                                        <Label>本人の志望動機</Label>
                                        <Button variant="ghost" size="sm" className="h-6 text-xs text-blue-600 hover:text-blue-700">
                                            <Wand2 className="w-3 h-3 mr-1" /> AI推敲
                                        </Button>
                                    </div>
                                    <Textarea
                                        placeholder="本人の言葉で記入してください"
                                        className="min-h-[120px] text-base"
                                        value={motivation}
                                        onChange={e => setMotivation(e.target.value)}
                                    />
                                </CardContent>
                            </Card>
                        </section>

                        {/* 5. Staff Recommendation */}
                        <section>
                            <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                                <span className="bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">4</span>
                                スタッフ推薦コメント
                            </h2>
                            <Card>
                                <CardContent className="p-6 space-y-2">
                                    <div className="flex items-center justify-between">
                                        <Label>推薦コメント</Label>
                                        <Button variant="ghost" size="sm" className="h-6 text-xs text-blue-600 hover:text-blue-700">
                                            <Wand2 className="w-3 h-3 mr-1" /> AI下書き生成
                                        </Button>
                                    </div>
                                    <Textarea
                                        placeholder="支援員からの推薦コメントを記入してください"
                                        className="min-h-[150px] text-base"
                                        value={staffComment}
                                        onChange={e => setStaffComment(e.target.value)}
                                    />
                                </CardContent>
                            </Card>
                        </section>

                        <div className="flex justify-end gap-4 pt-4 pb-20">
                            <Button variant="outline" size="lg">下書き保存</Button>
                            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 px-8" onClick={() => {
                                console.log({ basicInfo, motivation, staffComment, uploadedFiles })
                                toast.success("求職者情報を登録しました")
                                navigate('/')
                            }}>
                                登録する
                            </Button>
                        </div>
                    </div>
                )}
            </main>
        </div>
    )
}
