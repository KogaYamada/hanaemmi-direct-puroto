import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { candidates } from '@/data/candidates'
import { ArrowLeft, Save } from 'lucide-react'
import { toast } from 'sonner'

export default function CandidateEdit() {
    const { id } = useParams<{ id: string }>()
    const navigate = useNavigate()
    const candidate = candidates.find(c => c.id === id)

    // Form state (pre-filled with candidate data)
    const [formData, setFormData] = useState({
        lastName: candidate?.lastName || '',
        firstName: candidate?.firstName || '',
        age: candidate?.age?.toString() || '',
        gender: candidate?.gender || '',
        prefecture: candidate?.prefecture || '',
        city: candidate?.city || '',
        disabilityType: candidate?.disabilityType || '',
        disabilityGrade: candidate?.disabilityGrade || '',
        desiredJobs: candidate?.desiredJobs.join(', ') || '',
        desiredHours: candidate?.desiredHours || '',
        desiredWage: candidate?.desiredWage || '',
        commute: candidate?.commute || '',
        accommodations: candidate?.accommodations.join('\n') || '',
        strengths: candidate?.strengths.join('\n') || '',
        weaknesses: candidate?.weaknesses.join('\n') || '',
        motivation: candidate?.motivation || '',
        staffComment: candidate?.staffComment || '',
    })

    if (!candidate) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-slate-700 mb-4">求職者が見つかりません</h2>
                    <Link to="/">
                        <Button variant="link">一覧に戻る</Button>
                    </Link>
                </div>
            </div>
        )
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        console.log('Updated data:', formData)
        toast.success(`${formData.lastName} ${formData.firstName}さんの情報を更新しました`)
        navigate(`/candidates/${id}`)
    }

    const updateField = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }))
    }

    return (
        <div className="max-w-4xl mx-auto px-4 md:px-6 py-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                    <Link to={`/candidates/${id}`}>
                        <Button variant="ghost" size="icon" className="rounded-full">
                            <ArrowLeft className="w-5 h-5" />
                        </Button>
                    </Link>
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800">求職者情報の編集</h2>
                        <p className="text-slate-500 text-sm">{candidate.id}</p>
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
                                <Label>姓</Label>
                                <Input value={formData.lastName} onChange={e => updateField('lastName', e.target.value)} />
                            </div>
                            <div className="space-y-2">
                                <Label>名</Label>
                                <Input value={formData.firstName} onChange={e => updateField('firstName', e.target.value)} />
                            </div>
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                            <div className="space-y-2">
                                <Label>年齢</Label>
                                <Input type="number" value={formData.age} onChange={e => updateField('age', e.target.value)} />
                            </div>
                            <div className="space-y-2">
                                <Label>性別</Label>
                                <Select value={formData.gender} onValueChange={v => updateField('gender', v)}>
                                    <SelectTrigger><SelectValue /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="男性">男性</SelectItem>
                                        <SelectItem value="女性">女性</SelectItem>
                                        <SelectItem value="その他">その他</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label>障害種別</Label>
                                <Input value={formData.disabilityType} onChange={e => updateField('disabilityType', e.target.value)} />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>都道府県</Label>
                                <Input value={formData.prefecture} onChange={e => updateField('prefecture', e.target.value)} />
                            </div>
                            <div className="space-y-2">
                                <Label>市区町村</Label>
                                <Input value={formData.city} onChange={e => updateField('city', e.target.value)} />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label>障害等級</Label>
                            <Input value={formData.disabilityGrade} onChange={e => updateField('disabilityGrade', e.target.value)} />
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
                            <Input value={formData.desiredJobs} onChange={e => updateField('desiredJobs', e.target.value)} />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>希望時間</Label>
                                <Input value={formData.desiredHours} onChange={e => updateField('desiredHours', e.target.value)} />
                            </div>
                            <div className="space-y-2">
                                <Label>希望賃金</Label>
                                <Input value={formData.desiredWage} onChange={e => updateField('desiredWage', e.target.value)} />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label>通勤条件</Label>
                            <Input value={formData.commute} onChange={e => updateField('commute', e.target.value)} />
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
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>苦手なこと (1行に1つ)</Label>
                            <Textarea
                                value={formData.weaknesses}
                                onChange={e => updateField('weaknesses', e.target.value)}
                                className="min-h-[80px]"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>配慮事項 (1行に1つ)</Label>
                            <Textarea
                                value={formData.accommodations}
                                onChange={e => updateField('accommodations', e.target.value)}
                                className="min-h-[100px]"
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
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>スタッフ推薦コメント</Label>
                            <Textarea
                                value={formData.staffComment}
                                onChange={e => updateField('staffComment', e.target.value)}
                                className="min-h-[150px]"
                            />
                        </div>
                    </CardContent>
                </Card>

                {/* Actions */}
                <div className="flex justify-end gap-4 pt-4">
                    <Link to={`/candidates/${id}`}>
                        <Button variant="outline" size="lg">キャンセル</Button>
                    </Link>
                    <Button type="submit" size="lg" className="gap-2 bg-emerald-600 hover:bg-emerald-700">
                        <Save className="w-4 h-4" /> 保存する
                    </Button>
                </div>
            </form>
        </div>
    )
}
