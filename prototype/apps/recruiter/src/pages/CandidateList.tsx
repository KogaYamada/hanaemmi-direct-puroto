import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter } from "@/components/ui/sheet"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { candidates, getAnonymousName, getAnonymousInitial, getAnonymousLocation, type Candidate } from '@/data/candidates'
import { MapPin, Briefcase, FileText, User, Heart, X, Send, CheckCircle2, Star, Clock, AlertTriangle, GraduationCap, Stethoscope, MessageSquare, Sparkles } from 'lucide-react'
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

    // AIおすすめ候補者の数
    const aiRecommendedCount = candidates.filter(c => c.aiRecommendation).length

    // フィルタリングとソート
    const filteredCandidates = candidates.filter(candidate => {
        if (activeTab === 'all') return !hiddenIds.has(candidate.id)
        if (activeTab === 'ai_recommend') return candidate.aiRecommendation && !hiddenIds.has(candidate.id)
        if (activeTab === 'kept') return keptIds.has(candidate.id)
        if (activeTab === 'scouted') return scoutedIds.has(candidate.id)
        if (activeTab === 'hidden') return hiddenIds.has(candidate.id)
        return true
    }).sort((a, b) => {
        // AIおすすめタブの場合はスコア順にソート
        if (activeTab === 'ai_recommend') {
            return (b.aiRecommendation?.score || 0) - (a.aiRecommendation?.score || 0)
        }
        return 0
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
                            <Link to="/scouts">
                                <Button variant="outline" size="sm" className="gap-2">
                                    <Send className="w-4 h-4" />
                                    スカウト管理
                                </Button>
                            </Link>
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
                        <TabsList className="grid grid-cols-5 w-full sm:w-[500px]">
                            <TabsTrigger value="all">すべて</TabsTrigger>
                            <TabsTrigger value="ai_recommend" className="gap-1">
                                <Sparkles className="w-3.5 h-3.5" />
                                AIおすすめ
                                {aiRecommendedCount > 0 && <Badge variant="secondary" className="h-5 px-1.5 text-[10px] bg-purple-100 text-purple-700">{aiRecommendedCount}</Badge>}
                            </TabsTrigger>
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
                            {activeTab === 'ai_recommend' && 'AIがおすすめする候補者（スコア順）'}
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
                                        activeTab === 'ai_recommend' ? 'AIおすすめ候補者はまだいません' :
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


                                            {/* Quick Aptitude & Strengths/Weaknesses Summary */}
                                            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
                                                {/* Aptitude */}
                                                {candidate.aptitude && candidate.aptitude.length > 0 && (
                                                    <div>
                                                        <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                                                            <Star className="w-3 h-3" /> 適性
                                                        </p>
                                                        <div className="flex flex-wrap gap-1">
                                                            {candidate.aptitude.slice(0, 3).map((item, i) => (
                                                                <div
                                                                    key={i}
                                                                    className={`
                                                                        inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[11px] font-medium
                                                                        ${item.rating === '◎'
                                                                            ? 'bg-pink-50 text-pink-700 border border-pink-200'
                                                                            : item.rating === '○'
                                                                                ? 'bg-blue-50 text-blue-700 border border-blue-200'
                                                                                : 'bg-slate-100 text-slate-500 border border-slate-200'
                                                                        }
                                                                    `}
                                                                    title={item.comment}
                                                                >
                                                                    <span>{item.field}</span>
                                                                    <span className={`font-bold ${item.rating === '◎' ? 'text-pink-500' : item.rating === '○' ? 'text-blue-500' : 'text-slate-400'}`}>
                                                                        {item.rating}
                                                                    </span>
                                                                </div>
                                                            ))}
                                                            {candidate.aptitude.length > 3 && (
                                                                <span className="text-[10px] text-slate-400 self-center">+{candidate.aptitude.length - 3}</span>
                                                            )}
                                                        </div>
                                                    </div>
                                                )}

                                                {/* Strengths & Weaknesses - vertical layout with multiple items */}
                                                <div className="space-y-1.5 text-[11px]">
                                                    {/* Strengths */}
                                                    {candidate.strengths && candidate.strengths.length > 0 && (
                                                        <div className="space-y-0.5">
                                                            {candidate.strengths.slice(0, 2).map((item, i) => (
                                                                <div key={i} className="flex items-start gap-1">
                                                                    <CheckCircle2 className="w-3 h-3 text-emerald-500 mt-0.5 shrink-0" />
                                                                    <span className="text-slate-600 line-clamp-2">{item}</span>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    )}
                                                    {/* Weaknesses */}
                                                    {candidate.weaknesses && candidate.weaknesses.length > 0 && (
                                                        <div className="space-y-0.5">
                                                            {candidate.weaknesses.slice(0, 2).map((item, i) => (
                                                                <div key={i} className="flex items-start gap-1">
                                                                    <AlertTriangle className="w-3 h-3 text-amber-500 mt-0.5 shrink-0" />
                                                                    <span className="text-slate-600 line-clamp-2">{item}</span>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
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

            {/* Candidate Detail Sheet (Side Peek) */}
            <Sheet open={isDetailModalOpen} onOpenChange={setIsDetailModalOpen}>
                <SheetContent side="right" className="w-[66vw] max-w-none overflow-y-auto p-0">
                    {detailCandidate && (
                        <div className="flex flex-col h-full">
                            {/* Header */}
                            <SheetHeader className="sticky top-0 z-10 bg-white/95 backdrop-blur-md border-b border-slate-200 p-4">
                                <div className="flex items-center gap-4">
                                    <Avatar className="w-14 h-14 border-2 border-white shadow-md">
                                        <AvatarFallback className={`text-xl font-bold text-white ${detailCandidate.gender === '男性' ? 'bg-blue-500' : 'bg-pink-500'}`}>
                                            {getAnonymousInitial(detailCandidate)}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 flex-wrap">
                                            <SheetTitle className="text-xl font-bold">
                                                {getAnonymousName(detailCandidate)}
                                            </SheetTitle>
                                            <span className="text-sm text-slate-500">({detailCandidate.age}歳 / {detailCandidate.gender})</span>
                                        </div>
                                        <SheetDescription className="flex items-center gap-2 text-sm mt-1">
                                            <MapPin className="w-3.5 h-3.5" />
                                            {getAnonymousLocation(detailCandidate)}
                                            <span className="text-slate-300">|</span>
                                            <Badge className={`text-xs font-normal ${detailCandidate.disabilityType === '精神障害' ? 'bg-purple-50 text-purple-700' :
                                                detailCandidate.disabilityType === '発達障害' ? 'bg-amber-50 text-amber-700' :
                                                    detailCandidate.disabilityType === '身体障害' ? 'bg-blue-50 text-blue-700' :
                                                        'bg-emerald-50 text-emerald-700'
                                                }`}>
                                                {detailCandidate.disabilityType}
                                            </Badge>
                                        </SheetDescription>
                                    </div>
                                </div>
                            </SheetHeader>

                            {/* Main Content Area with 2-Column Layout */}
                            <div className="flex-1 p-6">
                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                    {/* Left Column - Main Content */}
                                    <div className="lg:col-span-2 space-y-6">
                                        {/* 本人情報 (障害等級、障害の状態、職務経歴、保有資格をまとめる) */}
                                        <Card className="border-slate-200 shadow-sm">
                                            <CardContent className="p-4 space-y-6">
                                                <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                                                    <User className="w-4 h-4 text-slate-500" /> 本人情報
                                                </h3>

                                                {/* 障害の状態（手帳情報含む） */}
                                                <div>
                                                    <h4 className="text-xs font-semibold text-slate-500 mb-2 flex items-center gap-1">
                                                        <FileText className="w-3.5 h-3.5" /> 障害の状態
                                                    </h4>
                                                    <div className="grid grid-cols-2 gap-4">
                                                        <div className="bg-slate-50 p-3 rounded-lg text-sm space-y-1">
                                                            <div><span className="text-slate-500 text-xs">障害等級:</span> <span className="font-medium">{detailCandidate.disabilityGrade}</span></div>
                                                            <div><span className="text-slate-500 text-xs">診断名:</span> {detailCandidate.disabilityInfo.diagnosis}</div>
                                                            <div><span className="text-slate-500 text-xs">発症:</span> {detailCandidate.disabilityInfo.onset}</div>
                                                            <div><span className="text-slate-500 text-xs">現状:</span> {detailCandidate.disabilityInfo.currentState}</div>
                                                        </div>
                                                        <div className="bg-slate-50 p-3 rounded-lg text-sm space-y-1">
                                                            <div><span className="text-slate-500 text-xs">通院:</span> {detailCandidate.hospitalVisit.frequency}</div>
                                                            <div><span className="text-slate-500 text-xs">服薬:</span> {detailCandidate.hospitalVisit.medication}</div>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* 職務経歴 */}
                                                <div>
                                                    <h4 className="text-xs font-semibold text-slate-500 mb-2 flex items-center gap-1">
                                                        <GraduationCap className="w-3.5 h-3.5" /> 職務経歴
                                                    </h4>
                                                    <div className="relative border-l-2 border-slate-100 ml-2 space-y-4 pb-2">
                                                        {detailCandidate.careerHistory.map((history, i) => (
                                                            <div key={i} className="pl-5 relative">
                                                                <div className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-2 border-white ${history.isCurrent ? 'bg-blue-500' : 'bg-slate-300'}`}></div>
                                                                <div className="text-xs text-slate-500 mb-0.5">{history.period}</div>
                                                                <div className={`text-sm ${history.isCurrent ? 'font-bold text-blue-700' : 'text-slate-700'}`}>
                                                                    {history.content}
                                                                </div>
                                                                {history.note && <div className="text-xs text-slate-400 mt-0.5">{history.note}</div>}
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>

                                                {/* 保有資格 */}
                                                {detailCandidate.certifications && detailCandidate.certifications.length > 0 && (
                                                    <div>
                                                        <h4 className="text-xs font-semibold text-slate-500 mb-2">保有資格</h4>
                                                        <div className="flex flex-wrap gap-2">
                                                            {detailCandidate.certifications.map((cert, i) => (
                                                                <Badge key={i} variant="secondary" className="bg-slate-100 text-slate-600 font-normal border border-slate-200 text-xs">
                                                                    {cert}
                                                                </Badge>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </CardContent>
                                        </Card>

                                        {/* 希望条件 (本人情報の下に移動) */}
                                        <Card className="border-0 shadow-lg bg-white">
                                            <CardContent className="p-4 space-y-4">
                                                <h3 className="text-sm font-bold flex items-center gap-2 text-slate-800">
                                                    <Heart className="w-4 h-4 text-pink-400" /> 希望条件
                                                </h3>
                                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                                    <div className="flex items-start gap-3">
                                                        <Briefcase className="w-4 h-4 text-slate-400 mt-0.5" />
                                                        <div>
                                                            <div className="text-xs text-slate-400">希望職種</div>
                                                            <div className="font-semibold text-sm">{detailCandidate.desiredJobs.join(' / ')}</div>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-start gap-3">
                                                        <Clock className="w-4 h-4 text-slate-400 mt-0.5" />
                                                        <div>
                                                            <div className="text-xs text-slate-400">希望時間</div>
                                                            <div className="font-semibold text-sm">{detailCandidate.desiredHours}</div>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-start gap-3">
                                                        <FileText className="w-4 h-4 text-slate-400 mt-0.5" />
                                                        <div>
                                                            <div className="text-xs text-slate-400">希望賃金</div>
                                                            <div className="font-semibold text-sm">{detailCandidate.desiredWage}</div>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-start gap-3">
                                                        <MapPin className="w-4 h-4 text-slate-400 mt-0.5" />
                                                        <div>
                                                            <div className="text-xs text-slate-400">通勤条件</div>
                                                            <div className="font-semibold text-sm">{detailCandidate.commute}</div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </CardContent>
                                        </Card>
                                        {/* スキル・就労実績 (出勤率、平均作業時間を含む) */}
                                        <Card className="border-slate-200 shadow-sm">
                                            <CardContent className="p-4 space-y-4">
                                                <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                                                    <Briefcase className="w-4 h-4 text-blue-500" /> スキル・就労実績
                                                </h3>

                                                {/* 出勤率・平均作業時間 */}
                                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                                    <div className="bg-emerald-50 rounded-xl p-4 text-center">
                                                        <div className="text-xs text-emerald-600 mb-1 flex items-center justify-center gap-1">
                                                            <Clock className="w-3 h-3" /> 出勤率
                                                        </div>
                                                        <div className="text-2xl font-bold text-emerald-700">{detailCandidate.attendanceRate}%</div>
                                                    </div>
                                                    {detailCandidate.avgWorkHours && (
                                                        <div className="bg-blue-50 rounded-xl p-4 text-center">
                                                            <div className="text-xs text-blue-600 mb-1">平均作業/日</div>
                                                            <div className="text-2xl font-bold text-blue-700">{detailCandidate.avgWorkHours}h</div>
                                                        </div>
                                                    )}
                                                </div>

                                                {/* スキル */}
                                                {detailCandidate.skills && detailCandidate.skills.length > 0 && (
                                                    <div className="grid grid-cols-2 gap-3">
                                                        {detailCandidate.skills.map((skill, i) => (
                                                            <div key={i} className="flex items-center justify-between p-3 border border-slate-100 rounded-lg">
                                                                <div>
                                                                    <div className="text-sm font-medium">{skill.name}</div>
                                                                    <div className="text-xs text-slate-400">{skill.category}・{skill.months}ヶ月</div>
                                                                </div>
                                                                <div className="flex gap-0.5">
                                                                    {Array.from({ length: 5 }).map((_, j) => (
                                                                        <div key={j} className={`w-2 h-2 rounded-full ${j < skill.level ? 'bg-indigo-400' : 'bg-slate-200'}`} />
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                            </CardContent>
                                        </Card>

                                        {/* 志望動機 (スタッフ推薦コメントの上に配置) */}
                                        <Card className="border-slate-200">
                                            <CardContent className="p-4">
                                                <h3 className="text-sm font-bold text-slate-700 mb-2">志望動機</h3>
                                                <p className="text-sm text-slate-600 leading-relaxed italic">
                                                    "{detailCandidate.motivation}"
                                                </p>
                                            </CardContent>
                                        </Card>

                                        {/* Staff Recommendation */}
                                        <Card className="border-0 shadow-lg bg-gradient-to-br from-indigo-50/50 to-purple-50/50 overflow-hidden">
                                            <CardContent className="p-5">
                                                <h3 className="text-sm font-semibold text-indigo-700 mb-3 flex items-center gap-2">
                                                    <MessageSquare className="w-4 h-4" /> スタッフ推薦コメント
                                                </h3>
                                                <div className="bg-white/60 p-4 rounded-xl shadow-sm mb-3">
                                                    <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                                                        {detailCandidate.staffComment}
                                                    </p>
                                                </div>
                                                <div className="text-xs text-slate-500 text-right">
                                                    <span className="font-semibold text-indigo-600">{detailCandidate.staffName}</span>
                                                    <span className="mx-1">・</span>
                                                    {detailCandidate.staffTitle} - {detailCandidate.facilityName}
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </div>

                                    {/* Right Column - Sidebar */}
                                    <div className="space-y-4 lg:sticky lg:top-24 h-fit">
                                        {/* AI Analysis - temporarily hidden
                                        {detailCandidate.aiRecommendation && (
                                            <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-50 to-indigo-50 overflow-hidden">
                                                <CardContent className="p-4">
                                                    <h3 className="text-sm font-semibold text-purple-700 mb-3 flex items-center gap-2">
                                                        <Sparkles className="w-4 h-4" /> AI分析
                                                    </h3>
                                                    <div className="flex items-center justify-center mb-4">
                                                        <div className="relative">
                                                            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center shadow-lg">
                                                                <span className="text-2xl font-bold text-white">{detailCandidate.aiRecommendation.score}%</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="mb-3">
                                                        <h4 className="text-xs font-semibold text-purple-600 mb-2">おすすめ理由</h4>
                                                        <ul className="space-y-1.5">
                                                            {detailCandidate.aiRecommendation.reasons.map((reason, i) => (
                                                                <li key={i} className="text-xs text-slate-700 bg-white/60 px-2 py-1.5 rounded flex items-start gap-1.5">
                                                                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                                                                    {reason}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                    <div>
                                                        <h4 className="text-xs font-semibold text-purple-600 mb-2">マッチした求人種別</h4>
                                                        <div className="flex flex-wrap gap-1.5">
                                                            {detailCandidate.aiRecommendation.matchedJobs.map((job, i) => (
                                                                <Badge key={i} className="bg-purple-100 text-purple-700 border border-purple-200 text-xs">
                                                                    {job}
                                                                </Badge>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        )}
                                        */}

                                        {/* 本人の強み・適性 (右カラムの一番上に移動) */}
                                        <Card className="border-slate-200 shadow-sm">
                                            <CardContent className="p-4">
                                                <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                                                    <Star className="w-4 h-4 text-amber-500" /> 本人の強み・適性
                                                </h3>

                                                {/* Quick Aptitude Summary */}
                                                {detailCandidate.aptitude && detailCandidate.aptitude.length > 0 && (
                                                    <div className="mb-4 pb-4 border-b border-slate-100">
                                                        <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">クイック適性</h4>
                                                        <div className="flex flex-wrap gap-1.5">
                                                            {detailCandidate.aptitude.slice(0, 8).map((item, i) => (
                                                                <div
                                                                    key={i}
                                                                    className={`
                                                                        inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium
                                                                        transition-all hover:scale-105
                                                                        ${item.rating === '◎'
                                                                            ? 'bg-pink-50 text-pink-700 border border-pink-200'
                                                                            : item.rating === '○'
                                                                                ? 'bg-blue-50 text-blue-700 border border-blue-200'
                                                                                : 'bg-slate-100 text-slate-600 border border-slate-200'
                                                                        }
                                                                    `}
                                                                    title={item.comment}
                                                                >
                                                                    <span>{item.field}</span>
                                                                    <span className={`
                                                                        font-bold
                                                                        ${item.rating === '◎' ? 'text-pink-500' : item.rating === '○' ? 'text-blue-500' : 'text-slate-400'}
                                                                    `}>
                                                                        {item.rating}
                                                                    </span>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}

                                                <div className="space-y-4">
                                                    <div>
                                                        <h4 className="text-xs font-semibold text-emerald-600 mb-2 flex items-center gap-1">
                                                            <CheckCircle2 className="w-3.5 h-3.5" /> 得意なこと
                                                        </h4>
                                                        <ul className="space-y-1.5">
                                                            {detailCandidate.strengths.map((item, i) => (
                                                                <li key={i} className="text-xs text-slate-700 bg-emerald-50/50 p-2 rounded">• {item}</li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                    <div>
                                                        <h4 className="text-xs font-semibold text-amber-600 mb-2 flex items-center gap-1">
                                                            <AlertTriangle className="w-3.5 h-3.5" /> 苦手なこと
                                                        </h4>
                                                        <ul className="space-y-1.5">
                                                            {detailCandidate.weaknesses.map((item, i) => (
                                                                <li key={i} className="text-xs text-slate-700 bg-amber-50/50 p-2 rounded">• {item}</li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                </div>
                                            </CardContent>
                                        </Card>

                                        {/* Accommodations */}
                                        <Card className="border-slate-200">
                                            <CardContent className="p-4 space-y-4">
                                                <h3 className="text-sm font-bold flex items-center gap-2 text-slate-800">
                                                    <Stethoscope className="w-4 h-4 text-slate-500" /> 配慮・支援
                                                </h3>
                                                <ul className="space-y-2">
                                                    {detailCandidate.accommodations.map((item, i) => (
                                                        <li key={i} className="text-sm bg-blue-50 text-blue-800 px-3 py-2 rounded-lg leading-snug">
                                                            {item}
                                                        </li>
                                                    ))}
                                                </ul>
                                                {detailCandidate.troubleGuide && detailCandidate.troubleGuide.length > 0 && (
                                                    <div>
                                                        <h4 className="text-xs font-semibold text-slate-500 mb-2">トラブル対応ガイド</h4>
                                                        <div className="space-y-2">
                                                            {detailCandidate.troubleGuide.map((guide, i) => (
                                                                <div key={i} className="text-xs bg-slate-50 p-2 rounded border border-slate-100">
                                                                    <div className="font-semibold text-slate-700 mb-1">Q. {guide.situation}</div>
                                                                    <div className="text-slate-600 pl-3 border-l-2 border-amber-300">A. {guide.response}</div>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </CardContent>
                                        </Card>
                                    </div>
                                </div>
                            </div>

                            {/* Footer Actions */}
                            <SheetFooter className="sticky bottom-0 bg-white/95 backdrop-blur-md border-t border-slate-200 p-4 flex-row justify-end gap-3">
                                <Button variant="outline" onClick={() => setIsDetailModalOpen(false)}>
                                    閉じる
                                </Button>
                                <Button
                                    variant={hiddenIds.has(detailCandidate.id) ? "secondary" : "outline"}
                                    className={hiddenIds.has(detailCandidate.id) ? 'bg-slate-200 text-slate-600' : ''}
                                    onClick={(e) => { handleToggleHide(detailCandidate.id, e); }}
                                >
                                    <X className="w-4 h-4 mr-2" />
                                    {hiddenIds.has(detailCandidate.id) ? '見送り解除' : '見送り'}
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
                                        className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-md"
                                        onClick={(e) => {
                                            setIsDetailModalOpen(false)
                                            openScoutModal(detailCandidate, e)
                                        }}
                                    >
                                        <Send className="w-4 h-4 mr-2" /> スカウトする
                                    </Button>
                                )}
                            </SheetFooter>
                        </div>
                    )}
                </SheetContent>
            </Sheet>
        </div>
    )
}
