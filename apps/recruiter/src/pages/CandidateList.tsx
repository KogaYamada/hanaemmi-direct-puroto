import { useState } from 'react'
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { candidates, getAnonymousName, getAnonymousLocation, type Candidate } from '@/data/candidates'
import { MapPin, Briefcase, FileText, User, Heart, X, Send, CheckCircle2, Star, Clock, AlertTriangle, GraduationCap, Stethoscope, MessageSquare } from 'lucide-react'
import { Separator } from '@/components/ui/separator'
import { Progress } from '@/components/ui/progress'
import { toast } from "sonner"

export default function CandidateList() {
    const [keptIds, setKeptIds] = useState<Set<string>>(new Set())
    const [hiddenIds, setHiddenIds] = useState<Set<string>>(new Set())
    const [scoutedIds, setScoutedIds] = useState<Set<string>>(new Set())
    const [activeTab, setActiveTab] = useState<string>('all')

    // Scout Modal State
    const [isScoutModalOpen, setIsScoutModalOpen] = useState(false)
    const [scoutTarget, setScoutTarget] = useState<Candidate | null>(null)
    const [scoutMessage, setScoutMessage] = useState('')
    const [template, setTemplate] = useState('template1')

    // Detail Modal State
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)
    const [detailCandidate, setDetailCandidate] = useState<Candidate | null>(null)

    const openDetailModal = (candidate: Candidate, e: React.MouseEvent) => {
        e.preventDefault()
        setDetailCandidate(candidate)
        setIsDetailModalOpen(true)
    }

    const templates = {
        template1: 'はじめまして。貴殿のプロフィールを拝見し、ぜひ一度お話しさせていただきたくご連絡いたしました。弊社の〇〇業務において、貴殿のスキルが活かせると考えております。',
        template2: '突然のご連絡失礼いたします。現在弊社では〇〇のポジションを募集しており、貴殿の経歴に非常に魅力を感じました。カジュアル面談からでも結構ですので、ご検討いただけますと幸いです。',
        custom: ''
    }

    const handleToggleKeep = (id: string, e: React.MouseEvent) => {
        e.preventDefault()
        const newKept = new Set(keptIds)
        const newHidden = new Set(hiddenIds)

        if (newKept.has(id)) {
            newKept.delete(id)
        } else {
            newKept.add(id)
            newHidden.delete(id) // Remove from hidden if kept
            toast.success("「気になる」リストに追加しました")
        }
        setKeptIds(newKept)
        setHiddenIds(newHidden)
    }

    const handleToggleHide = (id: string, e: React.MouseEvent) => {
        e.preventDefault()
        const newKept = new Set(keptIds)
        const newHidden = new Set(hiddenIds)

        if (newHidden.has(id)) {
            newHidden.delete(id)
        } else {
            newHidden.add(id)
            newKept.delete(id) // Remove from kept if hidden
            toast.info("「見送り」リストに移動しました")
        }
        setKeptIds(newKept)
        setHiddenIds(newHidden)
    }

    const openScoutModal = (candidate: Candidate, e: React.MouseEvent) => {
        e.preventDefault()
        setScoutTarget(candidate)
        setTemplate('template1')
        setScoutMessage(templates.template1)
        setIsScoutModalOpen(true)
    }

    const handleSendScout = () => {
        if (scoutTarget) {
            const newScouted = new Set(scoutedIds)
            newScouted.add(scoutTarget.id)
            setScoutedIds(newScouted)

            // Add to kept automatically when scouted
            const newKept = new Set(keptIds)
            newKept.add(scoutTarget.id)
            setKeptIds(newKept)

            setIsScoutModalOpen(false)
            toast.success(`${getAnonymousName(scoutTarget)}へスカウトを送信しました！`)
        }
    }

    const handleTemplateChange = (value: string) => {
        setTemplate(value)
        if (value !== 'custom') {
            // @ts-ignore
            setScoutMessage(templates[value])
        } else {
            setScoutMessage('')
        }
    }

    const filteredCandidates = candidates.filter(candidate => {
        if (activeTab === 'all') return !hiddenIds.has(candidate.id)
        if (activeTab === 'kept') return keptIds.has(candidate.id)
        if (activeTab === 'scouted') return scoutedIds.has(candidate.id)
        if (activeTab === 'hidden') return hiddenIds.has(candidate.id)
        return true
    })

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
                                <p className="text-xs text-slate-500">求職者一覧</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <Badge variant="outline" className="border-emerald-500 text-emerald-600">
                                {candidates.length}名の候補者
                            </Badge>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-6xl mx-auto px-6 py-8">
                {/* Tabs & Filters */}
                <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab} className="mb-8">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
                        <TabsList className="grid grid-cols-4 w-full sm:w-[400px]">
                            <TabsTrigger value="all">すべて</TabsTrigger>
                            <TabsTrigger value="kept" className="gap-1">
                                気になる
                                {keptIds.size > 0 && <Badge variant="secondary" className="h-5 px-1.5 text-[10px] bg-pink-100 text-pink-700">{keptIds.size}</Badge>}
                            </TabsTrigger>
                            <TabsTrigger value="scouted" className="gap-1">
                                済み
                                {scoutedIds.size > 0 && <Badge variant="secondary" className="h-5 px-1.5 text-[10px] bg-blue-100 text-blue-700">{scoutedIds.size}</Badge>}
                            </TabsTrigger>
                            <TabsTrigger value="hidden">見送り</TabsTrigger>
                        </TabsList>

                        <p className="text-sm text-slate-500">
                            {activeTab === 'all' && '全件表示（見送りを除く）'}
                            {activeTab === 'kept' && '「気になる」リストに保存した候補者'}
                            {activeTab === 'scouted' && 'スカウト送信済みの候補者'}
                            {activeTab === 'hidden' && '「見送り」とした候補者'}
                        </p>
                    </div>

                    <TabsContent value={activeTab} className="mt-0">
                        {filteredCandidates.length === 0 ? (
                            <div className="text-center py-20 bg-white/50 rounded-xl border border-dashed border-slate-300">
                                <p className="text-slate-500">
                                    {activeTab === 'all' ? '表示できる候補者がいません' :
                                        activeTab === 'kept' ? '「気になる」候補者はまだいません' :
                                            activeTab === 'scouted' ? 'スカウト送信済みの候補者はまだいません' :
                                                '見送り候補者はまだいません'}
                                </p>
                            </div>
                        ) : (
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredCandidates.map((candidate) => (
                                    <Card key={candidate.id} className={`border-0 shadow-lg hover:shadow-xl transition-all duration-300 group overflow-hidden flex flex-col relative ${hiddenIds.has(candidate.id) && activeTab !== 'hidden' ? 'opacity-50 grayscale' : ''}`}>

                                        {/* Action Buttons (Absolute Top Right) */}
                                        <div className="absolute top-3 right-3 flex gap-2 z-10">
                                            <Button
                                                size="icon"
                                                variant="secondary"
                                                className={`rounded-full shadow-sm w-9 h-9 transition-colors ${keptIds.has(candidate.id) ? 'bg-pink-50 text-pink-500 hover:bg-pink-100' : 'bg-white/90 hover:bg-white text-slate-400 hover:text-pink-500'}`}
                                                onClick={(e) => handleToggleKeep(candidate.id, e)}
                                                title="気になるリストに追加"
                                            >
                                                <Heart className={`w-5 h-5 ${keptIds.has(candidate.id) ? 'fill-current' : ''}`} />
                                            </Button>
                                            <Button
                                                size="icon"
                                                variant="secondary"
                                                className={`rounded-full shadow-sm w-9 h-9 transition-colors ${hiddenIds.has(candidate.id) ? 'bg-slate-200 text-slate-600 hover:bg-slate-300' : 'bg-white/90 hover:bg-white text-slate-400 hover:text-slate-600'}`}
                                                onClick={(e) => handleToggleHide(candidate.id, e)}
                                                title="見送り（非表示にする）"
                                            >
                                                <X className="w-5 h-5" />
                                            </Button>
                                        </div>

                                        {/* Card Header */}
                                        <div className="px-5 py-3 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-700/50 flex justify-between items-center pr-24">
                                            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                                                <User className="w-4 h-4 text-slate-400" />
                                                <span className="font-bold text-lg">{getAnonymousName(candidate)}</span>
                                                <span className="text-xs text-slate-400 ml-1">
                                                    ({candidate.age}歳 / {candidate.gender})
                                                </span>
                                            </div>
                                        </div>

                                        <CardContent className="p-5 space-y-5 flex-1 flex flex-col">
                                            {/* High Priority: Disability Type & Location */}
                                            <div className="space-y-2">
                                                <div className="flex justify-between items-start">
                                                    <Badge className={`text-sm px-3 py-1 ${candidate.disabilityType === '精神障害' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-200' :
                                                        candidate.disabilityType === '発達障害' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-200' :
                                                            'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-200'
                                                        }`}>
                                                        {candidate.disabilityType}
                                                    </Badge>
                                                    <div className="flex items-center gap-1 text-xs text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full dark:bg-emerald-900/20">
                                                        <span>出勤率</span>
                                                        <span className="font-bold text-lg">{candidate.attendanceRate}%</span>
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-300">
                                                    <MapPin className="w-4 h-4 text-slate-400" />
                                                    {getAnonymousLocation(candidate)}
                                                </div>
                                            </div>

                                            {/* High Priority: Desired Jobs */}
                                            <div>
                                                <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                                                    <Briefcase className="w-3 h-3" /> 希望業務
                                                </p>
                                                <div className="flex flex-wrap gap-1.5">
                                                    {candidate.desiredJobs.slice(0, 3).map((job, i) => (
                                                        <Badge key={i} variant="secondary" className="font-medium bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200">
                                                            {job}
                                                        </Badge>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Option: Work Hours & Skills */}
                                            {(candidate.avgWorkHours || (candidate.skills && candidate.skills.length > 0)) && (
                                                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-3">
                                                    {candidate.avgWorkHours && (
                                                        <div className="flex justify-between items-center text-sm">
                                                            <span className="text-slate-500 text-xs">平均作業時間/日</span>
                                                            <span className="font-semibold text-slate-700 dark:text-slate-200">{candidate.avgWorkHours}h</span>
                                                        </div>
                                                    )}

                                                    {candidate.skills && candidate.skills.length > 0 && (
                                                        <div>
                                                            <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                                                                <FileText className="w-3 h-3" /> 主なスキル
                                                            </p>
                                                            <div className="space-y-1.5">
                                                                {candidate.skills.slice(0, 2).map((skill, i) => (
                                                                    <div key={i} className="flex justify-between items-center text-xs">
                                                                        <span className="text-slate-600 dark:text-slate-300 truncate pr-2 max-w-[140px]">{skill.name}</span>
                                                                        <div className="flex gap-0.5">
                                                                            {Array.from({ length: 5 }).map((_, j) => (
                                                                                <div key={j} className={`w-1.5 h-1.5 rounded-full ${j < skill.level ? 'bg-indigo-400' : 'bg-slate-200 dark:bg-slate-700'}`} />
                                                                            ))}
                                                                        </div>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </CardContent>

                                        {/* Card Footer: Detail & Scout Buttons */}
                                        <CardFooter className="p-4 bg-slate-50/50 dark:bg-slate-800/30 gap-3 border-t border-slate-100 dark:border-slate-700">
                                            <Button
                                                variant="outline"
                                                className="flex-1 bg-white hover:bg-slate-50 border-slate-200 text-slate-700"
                                                onClick={(e) => openDetailModal(candidate, e)}
                                            >
                                                詳細
                                            </Button>
                                            {scoutedIds.has(candidate.id) ? (
                                                <Button disabled className="flex-1 bg-slate-100 text-slate-400 border border-slate-200">
                                                    <CheckCircle2 className="w-4 h-4 mr-2" /> 送信済
                                                </Button>
                                            ) : (
                                                <Button
                                                    className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-sm"
                                                    onClick={(e) => openScoutModal(candidate, e)}
                                                >
                                                    <Send className="w-4 h-4 mr-2" /> スカウト
                                                </Button>
                                            )}
                                        </CardFooter>
                                    </Card>
                                ))}
                            </div>
                        )}
                    </TabsContent>
                </Tabs>

                {/* CTA Layout (only show on 'all' tab) */}
                {activeTab === 'all' && (
                    <div className="mt-12">
                        <Card className="border-0 shadow-xl bg-gradient-to-br from-slate-800 to-slate-900 text-white overflow-hidden relative">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none"></div>
                            <CardContent className="p-10 text-center relative z-10">
                                <h3 className="text-2xl font-bold mb-3">求人を掲載しませんか？</h3>
                                <p className="text-slate-300 mb-6 text-lg">障害者雇用に積極的な企業様を募集しています</p>
                                <Button size="lg" variant="outline" className="border-white/50 text-white hover:bg-white hover:text-slate-900 px-8">
                                    お問い合わせ
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                )}
            </main>

            {/* Scout Modal */}
            <Dialog open={isScoutModalOpen} onOpenChange={setIsScoutModalOpen}>
                <DialogContent className="sm:max-w-[500px]">
                    <DialogHeader>
                        <DialogTitle>スカウトメッセージ送信</DialogTitle>
                        <DialogDescription>
                            {scoutTarget && `${getAnonymousName(scoutTarget)} さんへ送るメッセージを作成してください。`}
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label>テンプレート選択</Label>
                            <Select value={template} onValueChange={handleTemplateChange}>
                                <SelectTrigger>
                                    <SelectValue placeholder="テンプレートを選択" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="template1">プロフィール閲覧経由</SelectItem>
                                    <SelectItem value="template2">求人公募経由（カジュアル）</SelectItem>
                                    <SelectItem value="custom">手動入力</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid gap-2">
                            <Label>メッセージ本文</Label>
                            <Textarea
                                value={scoutMessage}
                                onChange={(e) => setScoutMessage(e.target.value)}
                                placeholder="メッセージを入力してください"
                                className="h-32"
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsScoutModalOpen(false)}>キャンセル</Button>
                        <Button onClick={handleSendScout} className="bg-blue-600 hover:bg-blue-700 text-white">
                            <Send className="w-4 h-4 mr-2" /> 送信する
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Candidate Detail Modal */}
            <Dialog open={isDetailModalOpen} onOpenChange={setIsDetailModalOpen}>
                <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
                    {detailCandidate && (
                        <>
                            <DialogHeader className="pb-0">
                                <div className="flex items-start justify-between">
                                    <div>
                                        <DialogTitle className="text-2xl flex items-center gap-2">
                                            <User className="w-6 h-6 text-slate-400" />
                                            {getAnonymousName(detailCandidate)}
                                        </DialogTitle>
                                        <DialogDescription className="mt-1">
                                            {detailCandidate.age}歳 / {detailCandidate.gender} | {getAnonymousLocation(detailCandidate)}
                                        </DialogDescription>
                                    </div>
                                    <Badge className={`text-sm px-3 py-1 ${detailCandidate.disabilityType === '精神障害' ? 'bg-purple-100 text-purple-700' :
                                        detailCandidate.disabilityType === '発達障害' ? 'bg-amber-100 text-amber-700' :
                                            detailCandidate.disabilityType === '身体障害' ? 'bg-blue-100 text-blue-700' :
                                                detailCandidate.disabilityType === '知的障害' ? 'bg-emerald-100 text-emerald-700' :
                                                    'bg-slate-100 text-slate-600'
                                        }`}>
                                        {detailCandidate.disabilityType}
                                    </Badge>
                                </div>
                            </DialogHeader>

                            <Separator className="my-4" />

                            {/* Stats Row */}
                            <div className="grid grid-cols-2 gap-4 mb-4">
                                <div className="bg-emerald-50 rounded-lg p-4 text-center">
                                    <div className="text-xs text-emerald-600 mb-1 flex items-center justify-center gap-1">
                                        <Clock className="w-3 h-3" /> 出勤率
                                    </div>
                                    <div className="text-3xl font-bold text-emerald-700">{detailCandidate.attendanceRate}%</div>
                                    <Progress value={detailCandidate.attendanceRate} className="h-1 mt-2" />
                                </div>
                                {detailCandidate.avgWorkHours && (
                                    <div className="bg-blue-50 rounded-lg p-4 text-center">
                                        <div className="text-xs text-blue-600 mb-1">平均作業時間/日</div>
                                        <div className="text-3xl font-bold text-blue-700">{detailCandidate.avgWorkHours}h</div>
                                    </div>
                                )}
                            </div>

                            {/* Desired Jobs */}
                            <div className="mb-4">
                                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                                    <Briefcase className="w-3 h-3" /> 希望業務
                                </h4>
                                <div className="flex flex-wrap gap-2">
                                    {detailCandidate.desiredJobs.map((job, i) => (
                                        <Badge key={i} variant="secondary" className="bg-slate-100">{job}</Badge>
                                    ))}
                                </div>
                            </div>

                            {/* Strengths & Weaknesses */}
                            <div className="grid grid-cols-2 gap-4 mb-4">
                                <div>
                                    <h4 className="text-xs font-semibold text-emerald-600 uppercase tracking-wider mb-2 flex items-center gap-1">
                                        <Star className="w-3 h-3" /> 得意なこと
                                    </h4>
                                    <ul className="space-y-1">
                                        {detailCandidate.strengths.slice(0, 3).map((s, i) => (
                                            <li key={i} className="text-sm bg-emerald-50 p-2 rounded">• {s}</li>
                                        ))}
                                    </ul>
                                </div>
                                <div>
                                    <h4 className="text-xs font-semibold text-amber-600 uppercase tracking-wider mb-2 flex items-center gap-1">
                                        <AlertTriangle className="w-3 h-3" /> 苦手なこと
                                    </h4>
                                    <ul className="space-y-1">
                                        {detailCandidate.weaknesses.slice(0, 3).map((w, i) => (
                                            <li key={i} className="text-sm bg-amber-50 p-2 rounded">• {w}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            {/* Career History */}
                            <div className="mb-4">
                                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                                    <GraduationCap className="w-3 h-3" /> 経歴
                                </h4>
                                <div className="space-y-2">
                                    {detailCandidate.careerHistory.slice(0, 3).map((h, i) => (
                                        <div key={i} className={`text-sm p-2 rounded border-l-4 ${h.isCurrent ? 'border-emerald-500 bg-emerald-50/50' : 'border-slate-200 bg-slate-50'}`}>
                                            <div className="text-xs text-slate-400">{h.period}</div>
                                            <div className="font-medium">{h.content}</div>
                                            {h.note && <div className="text-xs text-slate-500">{h.note}</div>}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Accommodations */}
                            <div className="mb-4">
                                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                                    <Stethoscope className="w-3 h-3" /> 配慮事項
                                </h4>
                                <div className="flex flex-wrap gap-2">
                                    {detailCandidate.accommodations.map((a, i) => (
                                        <Badge key={i} variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">{a}</Badge>
                                    ))}
                                </div>
                            </div>

                            {/* Staff Comment */}
                            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg p-4 mb-4">
                                <h4 className="text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-2 flex items-center gap-1">
                                    <MessageSquare className="w-3 h-3" /> スタッフ推薦コメント
                                </h4>
                                <p className="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">{detailCandidate.staffComment}</p>
                                <div className="mt-2 text-xs text-slate-500 text-right">
                                    {detailCandidate.staffName} / {detailCandidate.staffTitle}
                                </div>
                            </div>

                            <DialogFooter className="gap-2">
                                <Button variant="outline" onClick={() => setIsDetailModalOpen(false)}>
                                    閉じる
                                </Button>
                                <Button
                                    variant="secondary"
                                    className={`${keptIds.has(detailCandidate.id) ? 'bg-pink-100 text-pink-600' : ''}`}
                                    onClick={(e) => { handleToggleKeep(detailCandidate.id, e); }}
                                >
                                    <Heart className={`w-4 h-4 mr-2 ${keptIds.has(detailCandidate.id) ? 'fill-current' : ''}`} />
                                    {keptIds.has(detailCandidate.id) ? '気になるから削除' : '気になるに追加'}
                                </Button>
                                {!scoutedIds.has(detailCandidate.id) && (
                                    <Button
                                        className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white"
                                        onClick={(e) => {
                                            setIsDetailModalOpen(false)
                                            openScoutModal(detailCandidate, e)
                                        }}
                                    >
                                        <Send className="w-4 h-4 mr-2" /> スカウトする
                                    </Button>
                                )}
                            </DialogFooter>
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    )
}
