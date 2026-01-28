import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from '@/components/ui/table'
import { scouts, getStatusLabel, getStatusColor, statusFilterOptions, type ScoutStatus } from '@/data/scoutMock'
import { candidates, getAnonymousName } from '@/data/candidates'
import { Search, Send, Eye, ArrowUpDown, CheckCircle2, ArrowLeft } from 'lucide-react'

type StatusFilterOption = ScoutStatus | 'all'

// 求職者IDから情報を取得するヘルパー
const getCandidateInfo = (candidateId: string) => {
    const candidate = candidates.find(c => c.id === candidateId)
    if (!candidate) return { name: candidateId, disabilityType: '-', facilityName: '-' }
    return {
        name: getAnonymousName(candidate),
        disabilityType: candidate.disabilityType,
        facilityName: candidate.facilityName
    }
}

export default function ScoutManagementList() {
    const [searchQuery, setSearchQuery] = useState('')
    const [statusFilter, setStatusFilter] = useState<StatusFilterOption>('all')

    // ステータスごとの件数を計算
    const statusCounts = statusFilterOptions.reduce((acc, option) => {
        if (option.value === 'all') {
            acc[option.value] = scouts.length
        } else {
            acc[option.value] = scouts.filter(s => s.status === option.value).length
        }
        return acc
    }, {} as Record<StatusFilterOption, number>)

    const filteredScouts = scouts.filter(scout => {
        const candidateInfo = getCandidateInfo(scout.candidateId)
        const matchesSearch =
            candidateInfo.name.includes(searchQuery) ||
            candidateInfo.facilityName.includes(searchQuery) ||
            scout.candidateId.includes(searchQuery)

        const matchesStatus = statusFilter === 'all' || scout.status === statusFilter

        return matchesSearch && matchesStatus
    })

    // 日付フォーマット
    const formatDate = (dateString: string) => {
        const date = new Date(dateString)
        return date.toLocaleDateString('ja-JP', { year: 'numeric', month: '2-digit', day: '2-digit' })
    }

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
                                <p className="text-xs text-slate-500">スカウト管理</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <Link to="/">
                                <Button variant="outline" size="sm" className="gap-2">
                                    <ArrowLeft className="w-4 h-4" />
                                    求職者一覧
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-6xl mx-auto px-6 py-8">
                {/* Page Header */}
                <div className="mb-8">
                    <div className="flex items-center gap-3 mb-2">
                        <Send className="w-6 h-6 text-blue-600" />
                        <h2 className="text-2xl font-bold text-slate-800">スカウト管理</h2>
                    </div>
                    <p className="text-slate-500">送信したスカウトの進捗状況を確認できます。（ステータスの変更は事業所側で行われます）</p>
                </div>

                {/* Search & Stats */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                    <div className="relative max-w-md flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <Input
                            placeholder="求職者名・事業所名で検索..."
                            value={searchQuery}
                            onChange={e => setSearchQuery(e.target.value)}
                            className="pl-10"
                        />
                    </div>
                    <div className="flex items-center gap-4">
                        <Badge variant="outline" className="text-blue-600 border-blue-300 bg-blue-50">
                            スカウト総数: {scouts.length}件
                        </Badge>
                    </div>
                </div>

                {/* Status Filter Tabs */}
                <div className="mb-6">
                    <div className="flex flex-wrap gap-2 p-1.5 bg-slate-100/80 rounded-xl">
                        {statusFilterOptions.map((option) => {
                            const isActive = statusFilter === option.value
                            const count = statusCounts[option.value]
                            return (
                                <button
                                    key={option.value}
                                    onClick={() => setStatusFilter(option.value)}
                                    className={`
                                        flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                                        ${isActive
                                            ? 'bg-white text-slate-800 shadow-sm ring-1 ring-slate-200'
                                            : 'text-slate-600 hover:bg-white/50 hover:text-slate-700'
                                        }
                                    `}
                                >
                                    <span className={`w-2 h-2 rounded-full ${option.colorClass}`} />
                                    <span>{option.label}</span>
                                    <span className={`
                                        ml-1 px-2 py-0.5 rounded-full text-xs font-semibold
                                        ${isActive
                                            ? 'bg-slate-100 text-slate-700'
                                            : 'bg-slate-200/60 text-slate-500'
                                        }
                                    `}>
                                        {count}
                                    </span>
                                </button>
                            )
                        })}
                    </div>
                </div>

                {/* Table */}
                <Card className="border-0 shadow-lg">
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader>
                                <TableRow className="bg-slate-50">
                                    <TableHead>求職者</TableHead>
                                    <TableHead>事業所名</TableHead>
                                    <TableHead>
                                        <div className="flex items-center gap-1">
                                            送信日
                                            <ArrowUpDown className="w-3 h-3 text-slate-400" />
                                        </div>
                                    </TableHead>
                                    <TableHead>ステータス</TableHead>
                                    <TableHead className="text-right">操作</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredScouts.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={5} className="text-center py-12 text-slate-400">
                                            該当するスカウトがありません
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    filteredScouts.map(scout => {
                                        const candidateInfo = getCandidateInfo(scout.candidateId)
                                        return (
                                            <TableRow key={scout.id} className="hover:bg-slate-50/50">
                                                <TableCell>
                                                    <div className="font-semibold text-slate-800">
                                                        {candidateInfo.name}
                                                    </div>
                                                    <div className="text-xs text-slate-400">
                                                        {scout.candidateId}
                                                    </div>
                                                    <Badge variant="secondary" className="text-[10px] mt-1">
                                                        {candidateInfo.disabilityType}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="text-sm text-slate-700">
                                                        {candidateInfo.facilityName}
                                                    </div>
                                                </TableCell>
                                                <TableCell className="text-slate-600">
                                                    {formatDate(scout.sentAt)}
                                                </TableCell>
                                                <TableCell>
                                                    <Badge
                                                        variant="outline"
                                                        className={getStatusColor(scout.status)}
                                                    >
                                                        {scout.status === 'hired' && <CheckCircle2 className="w-3 h-3 mr-1" />}
                                                        {getStatusLabel(scout.status)}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <div className="flex items-center justify-end gap-2">
                                                        <Link to={`/scouts/${scout.id}`}>
                                                            <Button variant="ghost" size="sm" className="gap-1 text-slate-600">
                                                                <Eye className="w-4 h-4" /> 詳細
                                                            </Button>
                                                        </Link>
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        )
                                    })
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </main>
        </div>
    )
}
