import { useState, useEffect } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ArrowLeft, Save, UserPlus } from 'lucide-react'
import { toast } from 'sonner'
import { rakucoUsers } from '@/data/rakucoMock'

export default function CandidateNew() {
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()

    const [formData, setFormData] = useState({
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
        desiredJobs: '',
        desiredHours: '',
        desiredWage: '',
        commute: '',
        accommodations: '',
        strengths: '',
        weaknesses: '',
        motivation: '',
        staffComment: '',
    })

    // Rakucoからのインポート時にデータをプリフィル
    useEffect(() => {
        const from = searchParams.get('from')
        const id = searchParams.get('id')

        if (from === 'rakuco' && id) {
            const rakucoUser = rakucoUsers.find(u => u.id === id)
            if (rakucoUser) {
                setFormData({
                    lastName: rakucoUser.lastName,
                    firstName: rakucoUser.firstName,
                    lastNameKana: rakucoUser.lastNameKana,
                    firstNameKana: rakucoUser.firstNameKana,
                    age: String(rakucoUser.age),
                    gender: rakucoUser.gender,
                    prefecture: '',
                    city: '',
                    disabilityType: rakucoUser.disabilityType,
                    disabilityGrade: rakucoUser.disabilityGrade,
                    desiredJobs: rakucoUser.desiredJobs.join(', '),
                    desiredHours: '',
                    desiredWage: '',
                    commute: '',
                    accommodations: rakucoUser.accommodations.join('\n'),
                    strengths: rakucoUser.strengths.join('\n'),
                    weaknesses: rakucoUser.weaknesses.join('\n'),
                    motivation: '',
                    staffComment: '',
                })
            }
        }
    }, [searchParams])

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

    const updateField = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }))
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
                    <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                        <UserPlus className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800">新規求職者登録</h2>
                        <p className="text-slate-500 text-sm">求職者の情報を入力してください</p>
                    </div>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Basic Info */}
                <Card>
                    <CardHeader className="pb-4">
                        <CardTitle className="text-base">基本情報</CardTitle>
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
                    </CardContent>
                </Card>

                {/* Desired Conditions */}
                <Card>
                    <CardHeader className="pb-4">
                        <CardTitle className="text-base">希望条件</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label>希望職種 (カンマ区切り)</Label>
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

                {/* Strengths & Accommodations */}
                <Card>
                    <CardHeader className="pb-4">
                        <CardTitle className="text-base">特性・配慮事項</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label>得意なこと (1行に1つ)</Label>
                            <Textarea
                                value={formData.strengths}
                                onChange={e => updateField('strengths', e.target.value)}
                                className="min-h-[80px]"
                                placeholder="決められた手順に従った正確な作業&#10;黙々と集中して取り組む反復作業"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>苦手なこと (1行に1つ)</Label>
                            <Textarea
                                value={formData.weaknesses}
                                onChange={e => updateField('weaknesses', e.target.value)}
                                className="min-h-[80px]"
                                placeholder="複数タスクの同時進行&#10;急な予定変更への対応"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>配慮事項 (1行に1つ)</Label>
                            <Textarea
                                value={formData.accommodations}
                                onChange={e => updateField('accommodations', e.target.value)}
                                className="min-h-[100px]"
                                placeholder="急な予定変更は事前に伝えていただけると助かります&#10;疲労が溜まりやすいため、こまめな休憩が必要です"
                            />
                        </div>
                    </CardContent>
                </Card>

                {/* Motivation & Comment */}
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
                    </CardContent>
                </Card>

                {/* Actions */}
                <div className="flex justify-end gap-4 pt-4 pb-12">
                    <Link to="/">
                        <Button variant="outline" size="lg">キャンセル</Button>
                    </Link>
                    <Button type="submit" size="lg" className="gap-2 bg-emerald-600 hover:bg-emerald-700">
                        <Save className="w-4 h-4" /> 登録する
                    </Button>
                </div>
            </form>
        </div>
    )
}
