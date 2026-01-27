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
import { scouts, getStatusLabel, getStatusColor, type ScoutStatus } from '@/data/scoutMock'
import { candidates } from '@/data/candidates'
import { Search, Inbox, Eye, ArrowUpDown, CheckCircle2 } from 'lucide-react'

// ステータスフィルターのオプション定義
type StatusFilterOption = ScoutStatus | 'all'

const statusFilterOptions: { value: StatusFilterOption; label: string; colorClass: string }[] = [
    { value: 'all', label: '全て', colorClass: 'bg-slate-600' },
    { value: 'scout_received', label: 'スカウト受信', colorClass: 'bg-blue-500' },
    { value: 'in_progress', label: '選考中', colorClass: 'bg-amber-500' },
    { value: 'hired', label: '採用', colorClass: 'bg-emerald-500' },
    { value: 'rejected', label: '辞退/不採用', colorClass: 'bg-slate-400' },
]

// 求職者IDから名前を取得するヘルパー
const getCandidateName = (candidateId: string) => {
    const candidate = candidates.find(c => c.id === candidateId)
    return candidate ? `${candidate.lastName} ${candidate.firstName}` : candidateId
}

export default function ScoutList() {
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
        const candidateName = getCandidateName(scout.candidateId)
        const matchesSearch =
            candidateName.includes(searchQuery) ||
            scout.companyName.includes(searchQuery) ||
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
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
            {/* Page Header */}
            <div className="mb-8">
                <div className="flex items-center gap-3 mb-2">
                    <Inbox className="w-6 h-6 text-blue-600" />
                    <h2 className="text-2xl font-bold text-slate-800">選考一覧</h2>
                </div>
                <p className="text-slate-500">届いたスカウトの確認やステータス管理ができます。</p>
            </div>

            {/* Search & Stats */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                <div className="relative max-w-md flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input
                        placeholder="求職者名・企業名で検索..."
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
            <Card>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow className="bg-slate-50">
                                <TableHead>求職者</TableHead>
                                <TableHead>企業名</TableHead>
                                <TableHead>
                                    <div className="flex items-center gap-1">
                                        受信日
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
                                filteredScouts.map(scout => (
                                    <TableRow key={scout.id} className="hover:bg-slate-50/50">
                                        <TableCell>
                                            <Link
                                                to={`/candidates/${scout.candidateId}`}
                                                className="font-semibold text-slate-800 hover:text-blue-600 hover:underline"
                                            >
                                                {getCandidateName(scout.candidateId)}
                                            </Link>
                                            <div className="text-xs text-slate-400">
                                                {scout.candidateId}
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="font-medium text-slate-700">
                                                {scout.companyName}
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
                                ))
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
