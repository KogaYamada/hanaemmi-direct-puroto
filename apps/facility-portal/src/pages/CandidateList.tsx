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
import { candidates } from '@/data/candidates'
import { getScoutsByCandidateId } from '@/data/scoutMock'
import { Search, Eye, Edit, ToggleLeft, ToggleRight, Users, Upload, Bell } from 'lucide-react'
import { toast } from 'sonner'

// モック: 各ステータスを管理する状態
const initialPublishStatus: Record<string, boolean> = Object.fromEntries(
    candidates.map(c => [c.id, true])
)

export default function CandidateList() {
    const [searchQuery, setSearchQuery] = useState('')
    const [publishStatus, setPublishStatus] = useState(initialPublishStatus)

    const filteredCandidates = candidates.filter(c => {
        const matchesSearch = `${c.lastName} ${c.firstName}`.includes(searchQuery) ||
            c.disabilityType.includes(searchQuery) ||
            c.id.includes(searchQuery)

        return matchesSearch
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

    return (
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
            {/* Page Header */}
            <div className="mb-8">
                <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                        <Users className="w-6 h-6 text-emerald-600" />
                        <h2 className="text-2xl font-bold text-slate-800">登録済み求職者</h2>
                    </div>
                    <Link to="/import/rakuco">
                        <Button
                            className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white gap-2"
                        >
                            <Upload className="w-4 h-4" />
                            Rakucoからインポート
                        </Button>
                    </Link>
                </div>
                <p className="text-slate-500">登録している求職者の一覧です。プロフィールの管理や編集ができます。</p>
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
                                <TableHead>スカウト</TableHead>
                                <TableHead className="text-center">掲載</TableHead>
                                <TableHead className="text-right">操作</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredCandidates.map(candidate => {
                                const scoutCount = getScoutsByCandidateId(candidate.id).length
                                return (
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
                                            {scoutCount > 0 ? (
                                                <Link
                                                    to="/scouts"
                                                    className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
                                                >
                                                    <Bell className="w-3.5 h-3.5" />
                                                    <span className="text-sm font-medium">{scoutCount}件</span>
                                                </Link>
                                            ) : (
                                                <span className="text-slate-400 text-sm">─</span>
                                            )}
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
                                )
                            })}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}

