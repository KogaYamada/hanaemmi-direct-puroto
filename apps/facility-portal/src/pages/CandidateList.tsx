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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { candidates } from '@/data/candidates'
import { Search, Eye, Edit, ToggleLeft, ToggleRight, Users, Mail, Handshake, Clock, CheckCircle2, Download } from 'lucide-react'
import { toast } from 'sonner'
import RakucoImportModal from '@/components/RakucoImportModal'
import type { RakucoUser } from '@/data/rakucoMock'

// 求職者ステータスの型
type CandidateStatus = '登録中' | 'スカウト受信' | '面談調整中' | '採用決定'

// モック: 各ステータスを管理する状態
const initialPublishStatus: Record<string, boolean> = Object.fromEntries(
    candidates.map(c => [c.id, true])
)

// モック: 求職者ステータス（一部はスカウト受信済み）
const initialCandidateStatus: Record<string, CandidateStatus> = Object.fromEntries(
    candidates.map((c, i) => [c.id, i < 2 ? 'スカウト受信' : '登録中'])
)

// ステータスに応じたスタイルを返す
const getStatusStyle = (status: CandidateStatus) => {
    switch (status) {
        case '登録中':
            return 'bg-slate-100 text-slate-600 border-slate-200'
        case 'スカウト受信':
            return 'bg-blue-50 text-blue-700 border-blue-200'
        case '面談調整中':
            return 'bg-amber-50 text-amber-700 border-amber-200'
        case '採用決定':
            return 'bg-emerald-50 text-emerald-700 border-emerald-200'
        default:
            return 'bg-slate-100 text-slate-600'
    }
}

export default function CandidateList() {
    const [searchQuery, setSearchQuery] = useState('')
    const [publishStatus, setPublishStatus] = useState(initialPublishStatus)
    const [candidateStatus, setCandidateStatus] = useState(initialCandidateStatus)
    const [statusFilter, setStatusFilter] = useState<CandidateStatus | 'all'>('all')
    const [isRakucoImportOpen, setIsRakucoImportOpen] = useState(false)

    const handleRakucoImport = (users: RakucoUser[]) => {
        // モック: インポートされたユーザーをログ
        console.log('Imported users:', users)
        toast.success(`Rakucoから${users.length}名の利用者をインポートしました`)
    }

    const filteredCandidates = candidates.filter(c => {
        const matchesSearch = `${c.lastName} ${c.firstName}`.includes(searchQuery) ||
            c.disabilityType.includes(searchQuery) ||
            c.id.includes(searchQuery)

        const matchesStatus = statusFilter === 'all' || candidateStatus[c.id] === statusFilter

        return matchesSearch && matchesStatus
    })

    const togglePublish = (id: string, name: string) => {
        setPublishStatus(prev => {
            const newStatus = !prev[id]
            toast.success(newStatus
                ? `${name}さんを掲載中に変更しました`
                : `${name}さんを非掲載に変更しました`
            )
            return { ...prev, [id]: newStatus }
        })
    }

    // ステータス更新（採用決定など手動変更用）
    const updateCandidateStatus = (id: string, name: string, newStatus: CandidateStatus) => {
        setCandidateStatus(prev => {
            toast.success(`${name}さんのステータスを「${newStatus}」に変更しました`)
            return { ...prev, [id]: newStatus }
        })
    }

    // ステータス別のカウント
    const statusCounts = {
        all: candidates.length,
        登録中: Object.values(candidateStatus).filter(s => s === '登録中').length,
        スカウト受信: Object.values(candidateStatus).filter(s => s === 'スカウト受信').length,
        面談調整中: Object.values(candidateStatus).filter(s => s === '面談調整中').length,
        採用決定: Object.values(candidateStatus).filter(s => s === '採用決定').length,
    }

    return (
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
            {/* Page Header */}
            <div className="mb-8">
                <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                        <Users className="w-6 h-6 text-emerald-600" />
                        <h2 className="text-2xl font-bold text-slate-800">登録済み求職者</h2>
                    </div>
                    <Button
                        onClick={() => setIsRakucoImportOpen(true)}
                        className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white gap-2"
                    >
                        <Download className="w-4 h-4" />
                        Rakucoからインポート
                    </Button>
                </div>
                <p className="text-slate-500">登録している求職者の一覧です。ステータスの管理や詳細の確認・編集ができます。</p>
            </div>

            {/* Status Filter Tabs */}
            <div className="flex flex-wrap gap-2 mb-6">
                <Button
                    variant={statusFilter === 'all' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setStatusFilter('all')}
                    className="gap-1"
                >
                    すべて <Badge variant="secondary" className="ml-1 h-5">{statusCounts.all}</Badge>
                </Button>
                <Button
                    variant={statusFilter === '登録中' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setStatusFilter('登録中')}
                    className="gap-1"
                >
                    <Clock className="w-3 h-3" /> 登録中 <Badge variant="secondary" className="ml-1 h-5">{statusCounts.登録中}</Badge>
                </Button>
                <Button
                    variant={statusFilter === 'スカウト受信' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setStatusFilter('スカウト受信')}
                    className="gap-1"
                >
                    <Mail className="w-3 h-3" /> スカウト受信 <Badge variant="secondary" className="ml-1 h-5 bg-blue-100 text-blue-700">{statusCounts.スカウト受信}</Badge>
                </Button>
                <Button
                    variant={statusFilter === '面談調整中' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setStatusFilter('面談調整中')}
                    className="gap-1"
                >
                    <Handshake className="w-3 h-3" /> 面談調整中 <Badge variant="secondary" className="ml-1 h-5 bg-amber-100 text-amber-700">{statusCounts.面談調整中}</Badge>
                </Button>
                <Button
                    variant={statusFilter === '採用決定' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setStatusFilter('採用決定')}
                    className="gap-1"
                >
                    <CheckCircle2 className="w-3 h-3" /> 採用決定 <Badge variant="secondary" className="ml-1 h-5 bg-emerald-100 text-emerald-700">{statusCounts.採用決定}</Badge>
                </Button>
            </div>

            {/* Search & Stats */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div className="relative max-w-md flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input
                        placeholder="氏名・ID・障害種別で検索..."
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        className="pl-10"
                    />
                </div>
                <div className="flex items-center gap-4">
                    <Badge variant="outline" className="text-emerald-600 border-emerald-300 bg-emerald-50">
                        掲載中: {Object.values(publishStatus).filter(Boolean).length}名
                    </Badge>
                    <Badge variant="outline" className="text-slate-500 border-slate-300">
                        全{candidates.length}名
                    </Badge>
                </div>
            </div>

            {/* Table */}
            <Card>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow className="bg-slate-50">
                                <TableHead className="w-[120px]">ID</TableHead>
                                <TableHead>氏名</TableHead>
                                <TableHead>年齢・性別</TableHead>
                                <TableHead>障害種別</TableHead>
                                <TableHead>出勤率</TableHead>
                                <TableHead>ステータス</TableHead>
                                <TableHead className="text-center">掲載</TableHead>
                                <TableHead className="text-right">操作</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredCandidates.map(candidate => (
                                <TableRow key={candidate.id} className="hover:bg-slate-50/50">
                                    <TableCell className="font-mono text-xs text-slate-500">
                                        {candidate.id}
                                    </TableCell>
                                    <TableCell>
                                        <div className="font-semibold text-slate-800">
                                            {candidate.lastName} {candidate.firstName}
                                        </div>
                                        <div className="text-xs text-slate-400">
                                            {candidate.lastNameKana} {candidate.firstNameKana}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        {candidate.age}歳 / {candidate.gender}
                                    </TableCell>
                                    <TableCell>
                                        <Badge
                                            variant="secondary"
                                            className={`text-xs ${candidate.disabilityType === '精神障害' ? 'bg-purple-50 text-purple-700' :
                                                candidate.disabilityType === '発達障害' ? 'bg-amber-50 text-amber-700' :
                                                    candidate.disabilityType === '身体障害' ? 'bg-blue-50 text-blue-700' :
                                                        candidate.disabilityType === '知的障害' ? 'bg-emerald-50 text-emerald-700' :
                                                            'bg-slate-100 text-slate-600'
                                                }`}
                                        >
                                            {candidate.disabilityType}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>
                                        <span className={`font-semibold ${candidate.attendanceRate >= 90 ? 'text-emerald-600' :
                                            candidate.attendanceRate >= 80 ? 'text-amber-600' : 'text-red-500'
                                            }`}>
                                            {candidate.attendanceRate}%
                                        </span>
                                    </TableCell>
                                    <TableCell>
                                        <Select
                                            value={candidateStatus[candidate.id]}
                                            onValueChange={(value) => updateCandidateStatus(
                                                candidate.id,
                                                `${candidate.lastName}${candidate.firstName}`,
                                                value as CandidateStatus
                                            )}
                                        >
                                            <SelectTrigger className={`w-[140px] h-8 text-xs ${getStatusStyle(candidateStatus[candidate.id])}`}>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="登録中">
                                                    <div className="flex items-center gap-2">
                                                        <Clock className="w-3 h-3" /> 登録中
                                                    </div>
                                                </SelectItem>
                                                <SelectItem value="スカウト受信">
                                                    <div className="flex items-center gap-2">
                                                        <Mail className="w-3 h-3" /> スカウト受信
                                                    </div>
                                                </SelectItem>
                                                <SelectItem value="面談調整中">
                                                    <div className="flex items-center gap-2">
                                                        <Handshake className="w-3 h-3" /> 面談調整中
                                                    </div>
                                                </SelectItem>
                                                <SelectItem value="採用決定">
                                                    <div className="flex items-center gap-2">
                                                        <CheckCircle2 className="w-3 h-3" /> 採用決定
                                                    </div>
                                                </SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </TableCell>
                                    <TableCell className="text-center">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="p-1"
                                            onClick={() => togglePublish(candidate.id, `${candidate.lastName}${candidate.firstName}`)}
                                        >
                                            {publishStatus[candidate.id] ? (
                                                <ToggleRight className="w-8 h-8 text-emerald-500" />
                                            ) : (
                                                <ToggleLeft className="w-8 h-8 text-slate-300" />
                                            )}
                                        </Button>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <Link to={`/candidates/${candidate.id}`}>
                                                <Button variant="ghost" size="sm" className="gap-1 text-slate-600">
                                                    <Eye className="w-4 h-4" /> 詳細
                                                </Button>
                                            </Link>
                                            <Link to={`/candidates/${candidate.id}/edit`}>
                                                <Button variant="ghost" size="sm" className="gap-1 text-blue-600">
                                                    <Edit className="w-4 h-4" /> 編集
                                                </Button>
                                            </Link>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            {/* Rakuco Import Modal */}
            <RakucoImportModal
                isOpen={isRakucoImportOpen}
                onClose={() => setIsRakucoImportOpen(false)}
                onImportComplete={handleRakucoImport}
            />
        </div>
    )
}
