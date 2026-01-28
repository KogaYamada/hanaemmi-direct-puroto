import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
    ArrowLeft,
    Building2,
    ChevronRight,
    MessageSquare
} from 'lucide-react'
import { userScouts, getScoutStatusLabel, getScoutStatusColor, type UserScout } from '@/data/userMock'

type FilterStatus = 'all' | 'new' | 'progress' | 'ended'

export default function ScoutList() {
    const navigate = useNavigate()
    const [filter, setFilter] = useState<FilterStatus>('all')

    const filteredScouts = userScouts.filter(scout => {
        switch (filter) {
            case 'new':
                return scout.status === 'scout_sent' || scout.status === 'viewed'
            case 'progress':
                return scout.status === 'interested' || scout.status === 'applied' || scout.status === 'in_progress'
            case 'ended':
                return scout.status === 'hired' || scout.status === 'rejected' || scout.status === 'declined'
            default:
                return true
        }
    })

    const formatDate = (dateString: string) => {
        const date = new Date(dateString)
        return `${date.getFullYear()}/${date.getMonth() + 1}/${date.getDate()}`
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
            {/* ヘッダー */}
            <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
                <div className="max-w-lg mx-auto px-4 py-3 flex items-center gap-3">
                    <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                    <h1 className="text-lg font-bold text-slate-800">スカウト一覧</h1>
                </div>
            </header>

            <main className="max-w-lg mx-auto px-4 py-4 space-y-4">
                {/* フィルター */}
                <Tabs value={filter} onValueChange={(v) => setFilter(v as FilterStatus)}>
                    <TabsList className="grid w-full grid-cols-4 h-10">
                        <TabsTrigger value="all" className="text-xs">すべて</TabsTrigger>
                        <TabsTrigger value="new" className="text-xs">新着</TabsTrigger>
                        <TabsTrigger value="progress" className="text-xs">進行中</TabsTrigger>
                        <TabsTrigger value="ended" className="text-xs">終了</TabsTrigger>
                    </TabsList>
                </Tabs>

                {/* スカウト一覧 */}
                <div className="space-y-3">
                    {filteredScouts.length === 0 ? (
                        <Card className="border-0 shadow-lg">
                            <CardContent className="p-8 text-center">
                                <Building2 className="w-12 h-12 mx-auto mb-3 text-slate-300" />
                                <p className="text-slate-500">スカウトはありません</p>
                            </CardContent>
                        </Card>
                    ) : (
                        filteredScouts.map(scout => (
                            <ScoutCard key={scout.id} scout={scout} formatDate={formatDate} />
                        ))
                    )}
                </div>
            </main>
        </div>
    )
}

function ScoutCard({ scout, formatDate }: { scout: UserScout; formatDate: (d: string) => string }) {
    return (
        <Link to={`/scouts/${scout.id}`}>
            <Card className="border-0 shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-lg flex items-center justify-center">
                                <Building2 className="w-5 h-5 text-slate-500" />
                            </div>
                            <div>
                                <div className="font-semibold text-slate-800">{scout.companyName}</div>
                                <div className="text-xs text-slate-500">{scout.companyIndustry}</div>
                            </div>
                        </div>
                        <Badge className={getScoutStatusColor(scout.status)}>
                            {getScoutStatusLabel(scout.status)}
                        </Badge>
                    </div>

                    <div className="ml-12 space-y-1">
                        <div className="font-medium text-slate-700">{scout.jobTitle}</div>
                        <div className="text-sm text-slate-500 line-clamp-1">{scout.jobDescription}</div>
                        <div className="flex items-center justify-between pt-2">
                            <div className="text-xs text-slate-400">
                                {formatDate(scout.sentAt)} 受信
                            </div>
                            <div className="flex items-center gap-2">
                                {scout.hasUnreadMessages && (
                                    <div className="flex items-center gap-1 text-red-500">
                                        <MessageSquare className="w-4 h-4" />
                                        <span className="text-xs font-medium">未読あり</span>
                                    </div>
                                )}
                                <ChevronRight className="w-5 h-5 text-slate-400" />
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </Link>
    )
}
