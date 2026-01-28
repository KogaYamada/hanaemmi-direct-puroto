import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { ArrowLeft, Save, Sparkles, CheckCircle2, FileText, Plus, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { FileUpload } from '@/components/FileUpload'

// Form data types matching Candidate interface
interface CareerHistoryItem {
    period: string
    content: string
    note: string
    isCurrent: boolean
}

interface SkillItem {
    name: string
    category: string
    months: number
}

interface AptitudeItem {
    field: string
    rating: '◎' | '○' | '△'
    comment: string
}

interface TroubleGuideItem {
    situation: string
    response: string
}

interface FormData {
    // Basic info
    lastName: string
    firstName: string
    lastNameKana: string
    firstNameKana: string
    age: string
    gender: string
    prefecture: string
    city: string
    disabilityType: string
    disabilityGrade: string
    certifications: string

    // Disability info
    diagnosis: string
    onset: string
    currentState: string
    hospitalFrequency: string
    medication: string

    // Desired conditions
    desiredJobs: string
    desiredHours: string
    desiredWage: string
    commute: string

    // Work performance
    attendanceRate: string
    avgWorkHours: string
    skills: SkillItem[]

    // Personal traits
    strengths: string
    weaknesses: string
    challenges: string

    // Accommodations
    accommodations: string
    troubleGuide: TroubleGuideItem[]

    // Career history
    careerHistory: CareerHistoryItem[]

    // Aptitude
    aptitude: AptitudeItem[]

    // Motivation & recommendation
    motivation: string
    staffComment: string
    staffName: string
    staffTitle: string
    facilityName: string
}

const initialFormData: FormData = {
    lastName: '',
    firstName: '',
    lastNameKana: '',
    firstNameKana: '',
    age: '',
    gender: '',
    prefecture: '',
    city: '',
    disabilityType: '',
    disabilityGrade: '',
    certifications: '',
    diagnosis: '',
    onset: '',
    currentState: '',
    hospitalFrequency: '',
    medication: '',
    desiredJobs: '',
    desiredHours: '',
    desiredWage: '',
    commute: '',
    attendanceRate: '',
    avgWorkHours: '',
    skills: [],
    strengths: '',
    weaknesses: '',
    challenges: '',
    accommodations: '',
    troubleGuide: [],
    careerHistory: [],
    aptitude: [],
    motivation: '',
    staffComment: '',
    staffName: '',
    staffTitle: '',
    facilityName: '',
}

// Mock AI analysis result
const mockAiResult: FormData = {
    lastName: '鈴木',
    firstName: '花子',
    lastNameKana: 'すずき',
    firstNameKana: 'はなこ',
    age: '32',
    gender: '女性',
    prefecture: '東京都',
    city: '世田谷区',
    disabilityType: '発達障害',
    disabilityGrade: '精神障害者保健福祉手帳 2級',
    certifications: '日商簿記2級, MOS Word エキスパート',
    diagnosis: 'ADHD（注意欠如・多動症）',
    onset: '2020年（成人後診断）',
    currentState: '服薬により症状は安定。集中力の維持に工夫が必要。',
    hospitalFrequency: '月1回',
    medication: 'あり（コンサータ）',
    desiredJobs: '経理事務, データ入力, 一般事務',
    desiredHours: '週30時間（1日6時間×5日）',
    desiredWage: '時給1,200円〜',
    commute: '電車で45分以内',
    attendanceRate: '96.5',
    avgWorkHours: '5.8',
    skills: [
        { name: '経理補助（仕訳入力）', category: '事務', months: 24 },
        { name: 'Excel（関数・ピボット）', category: 'PC作業', months: 36 },
        { name: '電話応対', category: '接客', months: 12 },
    ],
    strengths: '数字を扱う作業が得意で正確性が高い\n細かいミスに気づきやすい\n一つのことに集中して取り組める',
    weaknesses: '複数のタスクを同時に進めること\n口頭での複雑な指示の理解\n長時間の会議への参加',
    challenges: 'タスクの優先順位付け\n休憩のタイミングを自分で判断すること',
    accommodations: '指示は口頭よりも文書やメモで頂けると助かります\n1時間ごとに5分程度の小休憩があると集中力を維持できます\nマルチタスクは苦手なため、一つずつタスクを割り当てて頂けると確実に対応できます',
    troubleGuide: [
        { situation: '集中力が切れて落ち着きがなくなった時', response: '短い休憩を促してください。5分程度の休憩で回復します。' },
        { situation: '複数の指示で混乱した時', response: '一度タスクを整理し、優先順位を明確にして伝え直してください。' },
    ],
    careerHistory: [
        { period: '2022年4月〜現在', content: 'A型事業所にて経理補助・データ入力業務', note: '週5日勤務', isCurrent: true },
        { period: '2019年〜2021年', content: '一般企業で事務職として勤務', note: '体調悪化により退職', isCurrent: false },
    ],
    aptitude: [
        { field: '経理・会計', rating: '◎', comment: '数字への正確性が高く、簿記資格も保有' },
        { field: 'データ入力', rating: '◎', comment: 'タイピング速度・正確性ともに優秀' },
        { field: '電話応対', rating: '○', comment: '定型的な応対は可能。複雑な問い合わせは要サポート' },
    ],
    motivation: '前職での経験を活かし、経理や事務の仕事で長く働きたいと考えています。自分の特性を理解した上で、無理なく働ける環境を探しています。',
    staffComment: '真面目で責任感が強く、任された仕事は最後までやり遂げます。数字への正確性は特に高く、経理補助では月次処理のミスゼロを継続中です。休憩を適切に取ることで安定した勤務ができており、一般就労への準備は十分と考えます。',
    staffName: '佐藤 健太',
    staffTitle: '就労支援員',
    facilityName: '就労継続支援A型事業所 ワークサポート東京',
}

export default function CandidateNewWizard() {
    const navigate = useNavigate()
    const [step, setStep] = useState<1 | 2>(1)
    const [isProcessing, setIsProcessing] = useState(false)
    const [formData, setFormData] = useState<FormData>(initialFormData)

    const handleFileSelect = async (_file: File) => {
        setIsProcessing(true)

        // Simulate AI processing
        await new Promise(resolve => setTimeout(resolve, 2500))

        // Apply mock AI result
        setFormData(mockAiResult)
        setIsProcessing(false)
        setStep(2)
        toast.success('帳票の解析が完了しました', {
            description: 'AIが抽出した情報を確認・修正してください',
        })
    }

    const updateField = (field: keyof FormData, value: string | SkillItem[] | CareerHistoryItem[] | AptitudeItem[] | TroubleGuideItem[]) => {
        setFormData(prev => ({ ...prev, [field]: value }))
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        if (!formData.lastName || !formData.firstName) {
            toast.error('氏名は必須です')
            return
        }

        const newId = `RKC-2026-${String(Math.floor(Math.random() * 9000) + 1000)}`
        console.log('New candidate:', { id: newId, ...formData })
        toast.success(`${formData.lastName} ${formData.firstName}さんを登録しました`)
        navigate('/')
    }

    // Array item helpers
    const addSkill = () => {
        setFormData(prev => ({
            ...prev,
            skills: [...prev.skills, { name: '', category: '', months: 0 }]
        }))
    }

    const removeSkill = (index: number) => {
        setFormData(prev => ({
            ...prev,
            skills: prev.skills.filter((_, i) => i !== index)
        }))
    }

    const updateSkill = (index: number, field: keyof SkillItem, value: string | number) => {
        setFormData(prev => ({
            ...prev,
            skills: prev.skills.map((s, i) => i === index ? { ...s, [field]: value } : s)
        }))
    }

    const addCareer = () => {
        setFormData(prev => ({
            ...prev,
            careerHistory: [...prev.careerHistory, { period: '', content: '', note: '', isCurrent: false }]
        }))
    }

    const removeCareer = (index: number) => {
        setFormData(prev => ({
            ...prev,
            careerHistory: prev.careerHistory.filter((_, i) => i !== index)
        }))
    }

    const updateCareer = (index: number, field: keyof CareerHistoryItem, value: string | boolean) => {
        setFormData(prev => ({
            ...prev,
            careerHistory: prev.careerHistory.map((c, i) => i === index ? { ...c, [field]: value } : c)
        }))
    }

    const addAptitude = () => {
        setFormData(prev => ({
            ...prev,
            aptitude: [...prev.aptitude, { field: '', rating: '○' as const, comment: '' }]
        }))
    }

    const removeAptitude = (index: number) => {
        setFormData(prev => ({
            ...prev,
            aptitude: prev.aptitude.filter((_, i) => i !== index)
        }))
    }

    const updateAptitude = (index: number, field: keyof AptitudeItem, value: string) => {
        setFormData(prev => ({
            ...prev,
            aptitude: prev.aptitude.map((a, i) => i === index ? { ...a, [field]: value } : a)
        }))
    }

    const addTroubleGuide = () => {
        setFormData(prev => ({
            ...prev,
            troubleGuide: [...prev.troubleGuide, { situation: '', response: '' }]
        }))
    }

    const removeTroubleGuide = (index: number) => {
        setFormData(prev => ({
            ...prev,
            troubleGuide: prev.troubleGuide.filter((_, i) => i !== index)
        }))
    }

    const updateTroubleGuide = (index: number, field: keyof TroubleGuideItem, value: string) => {
        setFormData(prev => ({
            ...prev,
            troubleGuide: prev.troubleGuide.map((t, i) => i === index ? { ...t, [field]: value } : t)
        }))
    }

    return (
        <div className="max-w-4xl mx-auto px-4 md:px-6 py-8">
            {/* Header */}
            <div className="flex items-center gap-4 mb-8">
                <Link to="/">
                    <Button variant="ghost" size="icon" className="rounded-full">
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                </Link>
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                        <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800">新規求職者登録</h2>
                        <p className="text-slate-500 text-sm">
                            {step === 1 ? '帳票をアップロードしてAIで解析' : 'AI解析結果を確認・編集'}
                        </p>
                    </div>
                </div>
            </div>

            {/* Progress Steps */}
            <div className="flex items-center gap-4 mb-8">
                <div className={`flex items-center gap-2 ${step >= 1 ? 'text-blue-600' : 'text-slate-400'}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step >= 1 ? 'bg-blue-100' : 'bg-slate-100'}`}>
                        {step > 1 ? <CheckCircle2 className="w-5 h-5" /> : '1'}
                    </div>
                    <span className="font-medium">帳票アップロード</span>
                </div>
                <div className="flex-1 h-0.5 bg-slate-200">
                    <div className={`h-full transition-all ${step >= 2 ? 'w-full bg-blue-500' : 'w-0'}`} />
                </div>
                <div className={`flex items-center gap-2 ${step >= 2 ? 'text-blue-600' : 'text-slate-400'}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step >= 2 ? 'bg-blue-100' : 'bg-slate-100'}`}>
                        2
                    </div>
                    <span className="font-medium">情報確認・登録</span>
                </div>
            </div>

            {/* Step 1: File Upload */}
            {step === 1 && (
                <Card className="border-2">
                    <CardHeader className="text-center pb-2">
                        <CardTitle className="text-xl">帳票をアップロード</CardTitle>
                        <CardDescription>
                            アセスメントシートや情報提供書などをアップロードしてください。<br />
                            AIが自動で情報を抽出し、フォームに入力します。
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="pt-4">
                        <FileUpload
                            onFileSelect={handleFileSelect}
                            isProcessing={isProcessing}
                        />

                        <div className="mt-6 pt-6 border-t">
                            <p className="text-center text-sm text-slate-500">
                                帳票がない場合は
                                <button
                                    type="button"
                                    className="text-blue-600 hover:underline mx-1"
                                    onClick={() => setStep(2)}
                                >
                                    手動で入力
                                </button>
                                することもできます
                            </p>
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Step 2: Form */}
            {step === 2 && (
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* AI Badge */}
                    {formData.lastName && (
                        <div className="flex items-center gap-2 p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-100">
                            <Sparkles className="w-5 h-5 text-blue-600" />
                            <span className="text-sm text-blue-800">
                                AIが帳票から情報を抽出しました。内容を確認・修正してください。
                            </span>
                        </div>
                    )}

                    {/* Basic Info */}
                    <Card>
                        <CardHeader className="pb-4">
                            <CardTitle className="text-base flex items-center gap-2">
                                <FileText className="w-4 h-4" /> 基本情報
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>姓 <span className="text-red-500">*</span></Label>
                                    <Input
                                        value={formData.lastName}
                                        onChange={e => updateField('lastName', e.target.value)}
                                        placeholder="山田"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>名 <span className="text-red-500">*</span></Label>
                                    <Input
                                        value={formData.firstName}
                                        onChange={e => updateField('firstName', e.target.value)}
                                        placeholder="太郎"
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>姓（フリガナ）</Label>
                                    <Input
                                        value={formData.lastNameKana}
                                        onChange={e => updateField('lastNameKana', e.target.value)}
                                        placeholder="やまだ"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>名（フリガナ）</Label>
                                    <Input
                                        value={formData.firstNameKana}
                                        onChange={e => updateField('firstNameKana', e.target.value)}
                                        placeholder="たろう"
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                                <div className="space-y-2">
                                    <Label>年齢</Label>
                                    <Input
                                        type="number"
                                        value={formData.age}
                                        onChange={e => updateField('age', e.target.value)}
                                        placeholder="30"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>性別</Label>
                                    <Select value={formData.gender} onValueChange={v => updateField('gender', v)}>
                                        <SelectTrigger><SelectValue placeholder="選択" /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="男性">男性</SelectItem>
                                            <SelectItem value="女性">女性</SelectItem>
                                            <SelectItem value="その他">その他</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label>障害種別</Label>
                                    <Select value={formData.disabilityType} onValueChange={v => updateField('disabilityType', v)}>
                                        <SelectTrigger><SelectValue placeholder="選択" /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="精神障害">精神障害</SelectItem>
                                            <SelectItem value="発達障害">発達障害</SelectItem>
                                            <SelectItem value="身体障害">身体障害</SelectItem>
                                            <SelectItem value="知的障害">知的障害</SelectItem>
                                            <SelectItem value="難病">難病</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>都道府県</Label>
                                    <Input
                                        value={formData.prefecture}
                                        onChange={e => updateField('prefecture', e.target.value)}
                                        placeholder="大阪府"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>市区町村</Label>
                                    <Input
                                        value={formData.city}
                                        onChange={e => updateField('city', e.target.value)}
                                        placeholder="大阪市北区"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label>障害等級</Label>
                                <Input
                                    value={formData.disabilityGrade}
                                    onChange={e => updateField('disabilityGrade', e.target.value)}
                                    placeholder="精神障害者保健福祉手帳 2級"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>保有資格（カンマ区切り）</Label>
                                <Input
                                    value={formData.certifications}
                                    onChange={e => updateField('certifications', e.target.value)}
                                    placeholder="普通自動車免許, MOS Excel, 日商簿記3級"
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Disability & Medical Info */}
                    <Card>
                        <CardHeader className="pb-4">
                            <CardTitle className="text-base">障害・医療情報</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>診断名</Label>
                                    <Input
                                        value={formData.diagnosis}
                                        onChange={e => updateField('diagnosis', e.target.value)}
                                        placeholder="うつ病"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>発症時期</Label>
                                    <Input
                                        value={formData.onset}
                                        onChange={e => updateField('onset', e.target.value)}
                                        placeholder="2020年"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label>現在の状態</Label>
                                <Textarea
                                    value={formData.currentState}
                                    onChange={e => updateField('currentState', e.target.value)}
                                    placeholder="服薬により安定している"
                                    className="min-h-[60px]"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>通院頻度</Label>
                                    <Input
                                        value={formData.hospitalFrequency}
                                        onChange={e => updateField('hospitalFrequency', e.target.value)}
                                        placeholder="月1回"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>服薬</Label>
                                    <Input
                                        value={formData.medication}
                                        onChange={e => updateField('medication', e.target.value)}
                                        placeholder="あり"
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Desired Conditions */}
                    <Card>
                        <CardHeader className="pb-4">
                            <CardTitle className="text-base">希望条件</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label>希望職種（カンマ区切り）</Label>
                                <Input
                                    value={formData.desiredJobs}
                                    onChange={e => updateField('desiredJobs', e.target.value)}
                                    placeholder="データ入力, 軽作業, 事務補助"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>希望時間</Label>
                                    <Input
                                        value={formData.desiredHours}
                                        onChange={e => updateField('desiredHours', e.target.value)}
                                        placeholder="週20〜30時間"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>希望賃金</Label>
                                    <Input
                                        value={formData.desiredWage}
                                        onChange={e => updateField('desiredWage', e.target.value)}
                                        placeholder="時給1,100円〜"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label>通勤条件</Label>
                                <Input
                                    value={formData.commute}
                                    onChange={e => updateField('commute', e.target.value)}
                                    placeholder="公共交通機関で60分以内"
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Work Performance */}
                    <Card>
                        <CardHeader className="pb-4">
                            <CardTitle className="text-base">就労実績</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>直近出勤率（%）</Label>
                                    <Input
                                        type="number"
                                        step="0.1"
                                        value={formData.attendanceRate}
                                        onChange={e => updateField('attendanceRate', e.target.value)}
                                        placeholder="95.0"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>平均作業時間/日（時間）</Label>
                                    <Input
                                        type="number"
                                        step="0.1"
                                        value={formData.avgWorkHours}
                                        onChange={e => updateField('avgWorkHours', e.target.value)}
                                        placeholder="5.5"
                                    />
                                </div>
                            </div>

                            <Separator />

                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <Label>スキル</Label>
                                    <Button type="button" variant="outline" size="sm" onClick={addSkill} className="gap-1">
                                        <Plus className="w-3 h-3" /> 追加
                                    </Button>
                                </div>
                                {formData.skills.map((skill, i) => (
                                    <div key={i} className="grid grid-cols-12 gap-2 items-end p-3 bg-slate-50 rounded-lg">
                                        <div className="col-span-5 space-y-1">
                                            <Label className="text-xs">スキル名</Label>
                                            <Input
                                                value={skill.name}
                                                onChange={e => updateSkill(i, 'name', e.target.value)}
                                                placeholder="データ入力"
                                            />
                                        </div>
                                        <div className="col-span-4 space-y-1">
                                            <Label className="text-xs">カテゴリ</Label>
                                            <Input
                                                value={skill.category}
                                                onChange={e => updateSkill(i, 'category', e.target.value)}
                                                placeholder="PC作業"
                                            />
                                        </div>
                                        <div className="col-span-2 space-y-1">
                                            <Label className="text-xs">経験月数</Label>
                                            <Input
                                                type="number"
                                                value={skill.months}
                                                onChange={e => updateSkill(i, 'months', parseInt(e.target.value) || 0)}
                                            />
                                        </div>
                                        <Button type="button" variant="ghost" size="icon" onClick={() => removeSkill(i)} className="col-span-1 text-red-500">
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Personal Traits */}
                    <Card>
                        <CardHeader className="pb-4">
                            <CardTitle className="text-base">本人の特性</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label>得意なこと（1行に1つ）</Label>
                                <Textarea
                                    value={formData.strengths}
                                    onChange={e => updateField('strengths', e.target.value)}
                                    className="min-h-[80px]"
                                    placeholder="決められた手順に従った正確な作業&#10;黙々と集中して取り組む反復作業"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>苦手なこと（1行に1つ）</Label>
                                <Textarea
                                    value={formData.weaknesses}
                                    onChange={e => updateField('weaknesses', e.target.value)}
                                    className="min-h-[80px]"
                                    placeholder="複数タスクの同時進行&#10;急な予定変更への対応"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>課題・改善中のこと（1行に1つ）</Label>
                                <Textarea
                                    value={formData.challenges}
                                    onChange={e => updateField('challenges', e.target.value)}
                                    className="min-h-[60px]"
                                    placeholder="疲労のセルフモニタリング"
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Accommodations */}
                    <Card>
                        <CardHeader className="pb-4">
                            <CardTitle className="text-base">配慮・支援</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label>配慮事項（1行に1つ）</Label>
                                <Textarea
                                    value={formData.accommodations}
                                    onChange={e => updateField('accommodations', e.target.value)}
                                    className="min-h-[100px]"
                                    placeholder="急な予定変更は事前に伝えていただけると助かります&#10;疲労が溜まりやすいため、こまめな休憩が必要です"
                                />
                            </div>

                            <Separator />

                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <Label>トラブル対応ガイド</Label>
                                    <Button type="button" variant="outline" size="sm" onClick={addTroubleGuide} className="gap-1">
                                        <Plus className="w-3 h-3" /> 追加
                                    </Button>
                                </div>
                                {formData.troubleGuide.map((guide, i) => (
                                    <div key={i} className="p-3 bg-slate-50 rounded-lg space-y-2">
                                        <div className="flex items-start justify-between">
                                            <Label className="text-xs text-slate-500">状況 {i + 1}</Label>
                                            <Button type="button" variant="ghost" size="icon" onClick={() => removeTroubleGuide(i)} className="text-red-500 h-6 w-6">
                                                <Trash2 className="w-3 h-3" />
                                            </Button>
                                        </div>
                                        <Input
                                            value={guide.situation}
                                            onChange={e => updateTroubleGuide(i, 'situation', e.target.value)}
                                            placeholder="〜した時"
                                        />
                                        <Input
                                            value={guide.response}
                                            onChange={e => updateTroubleGuide(i, 'response', e.target.value)}
                                            placeholder="〜してください"
                                        />
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Career History */}
                    <Card>
                        <CardHeader className="pb-4">
                            <CardTitle className="text-base">職歴</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div className="flex justify-end">
                                <Button type="button" variant="outline" size="sm" onClick={addCareer} className="gap-1">
                                    <Plus className="w-3 h-3" /> 追加
                                </Button>
                            </div>
                            {formData.careerHistory.map((career, i) => (
                                <div key={i} className="p-3 bg-slate-50 rounded-lg space-y-2">
                                    <div className="flex items-start justify-between">
                                        <Label className="text-xs text-slate-500">職歴 {i + 1}</Label>
                                        <Button type="button" variant="ghost" size="icon" onClick={() => removeCareer(i)} className="text-red-500 h-6 w-6">
                                            <Trash2 className="w-3 h-3" />
                                        </Button>
                                    </div>
                                    <div className="grid grid-cols-2 gap-2">
                                        <Input
                                            value={career.period}
                                            onChange={e => updateCareer(i, 'period', e.target.value)}
                                            placeholder="2020年4月〜2022年3月"
                                        />
                                        <Input
                                            value={career.content}
                                            onChange={e => updateCareer(i, 'content', e.target.value)}
                                            placeholder="A社で事務職"
                                        />
                                    </div>
                                    <Input
                                        value={career.note}
                                        onChange={e => updateCareer(i, 'note', e.target.value)}
                                        placeholder="備考（任意）"
                                    />
                                    <label className="flex items-center gap-2 text-sm">
                                        <input
                                            type="checkbox"
                                            checked={career.isCurrent}
                                            onChange={e => updateCareer(i, 'isCurrent', e.target.checked)}
                                            className="rounded"
                                        />
                                        現在従事中
                                    </label>
                                </div>
                            ))}
                        </CardContent>
                    </Card>

                    {/* Aptitude */}
                    <Card>
                        <CardHeader className="pb-4">
                            <CardTitle className="text-base">就労適性（事業所評価）</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div className="flex justify-end">
                                <Button type="button" variant="outline" size="sm" onClick={addAptitude} className="gap-1">
                                    <Plus className="w-3 h-3" /> 追加
                                </Button>
                            </div>
                            {formData.aptitude.map((apt, i) => (
                                <div key={i} className="grid grid-cols-12 gap-2 items-end p-3 bg-slate-50 rounded-lg">
                                    <div className="col-span-3 space-y-1">
                                        <Label className="text-xs">分野</Label>
                                        <Input
                                            value={apt.field}
                                            onChange={e => updateAptitude(i, 'field', e.target.value)}
                                            placeholder="事務作業"
                                        />
                                    </div>
                                    <div className="col-span-2 space-y-1">
                                        <Label className="text-xs">評価</Label>
                                        <Select value={apt.rating} onValueChange={v => updateAptitude(i, 'rating', v)}>
                                            <SelectTrigger><SelectValue /></SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="◎">◎</SelectItem>
                                                <SelectItem value="○">○</SelectItem>
                                                <SelectItem value="△">△</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="col-span-6 space-y-1">
                                        <Label className="text-xs">コメント</Label>
                                        <Input
                                            value={apt.comment}
                                            onChange={e => updateAptitude(i, 'comment', e.target.value)}
                                            placeholder="評価コメント"
                                        />
                                    </div>
                                    <Button type="button" variant="ghost" size="icon" onClick={() => removeAptitude(i)} className="col-span-1 text-red-500">
                                        <Trash2 className="w-4 h-4" />
                                    </Button>
                                </div>
                            ))}
                        </CardContent>
                    </Card>

                    {/* Motivation & Recommendation */}
                    <Card>
                        <CardHeader className="pb-4">
                            <CardTitle className="text-base">志望動機・推薦コメント</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label>本人の志望動機</Label>
                                <Textarea
                                    value={formData.motivation}
                                    onChange={e => updateField('motivation', e.target.value)}
                                    className="min-h-[100px]"
                                    placeholder="本人の言葉で記入してください"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>スタッフ推薦コメント</Label>
                                <Textarea
                                    value={formData.staffComment}
                                    onChange={e => updateField('staffComment', e.target.value)}
                                    className="min-h-[150px]"
                                    placeholder="支援員からの推薦コメントを記入してください"
                                />
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                                <div className="space-y-2">
                                    <Label>スタッフ名</Label>
                                    <Input
                                        value={formData.staffName}
                                        onChange={e => updateField('staffName', e.target.value)}
                                        placeholder="山田 太郎"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>役職</Label>
                                    <Input
                                        value={formData.staffTitle}
                                        onChange={e => updateField('staffTitle', e.target.value)}
                                        placeholder="就労支援員"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>事業所名</Label>
                                    <Input
                                        value={formData.facilityName}
                                        onChange={e => updateField('facilityName', e.target.value)}
                                        placeholder="ワークサポート大阪"
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Actions */}
                    <div className="flex justify-between gap-4 pt-4 pb-12">
                        <Button
                            type="button"
                            variant="outline"
                            size="lg"
                            onClick={() => setStep(1)}
                            className="gap-2"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            戻る
                        </Button>
                        <div className="flex gap-4">
                            <Link to="/">
                                <Button variant="outline" size="lg">キャンセル</Button>
                            </Link>
                            <Button type="submit" size="lg" className="gap-2 bg-emerald-600 hover:bg-emerald-700">
                                <Save className="w-4 h-4" /> 登録する
                            </Button>
                        </div>
                    </div>
                </form>
            )}
        </div>
    )
}
