import { Link } from 'react-router-dom'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Check, Building2, Clock, AlertCircle, ExternalLink } from 'lucide-react'
import { getStatusColor, getStatusLabel, type Scout, type ScoutStatus } from '@/data/scoutMock'

interface SelectionStatusCardProps {
    scout: Scout
}

const HAPPY_PATH: { status: ScoutStatus; label: string }[] = [
    { status: 'scout_received', label: 'スカウト受信' },
    { status: 'in_progress', label: '選考中' },
    { status: 'hired', label: '採用' },
]

export function SelectionStatusCard({ scout }: SelectionStatusCardProps) {
    const isRejected = scout.status === 'rejected'

    // Find current step index in happy path (returns -1 if rejected)
    const currentStepIndex = HAPPY_PATH.findIndex(s => s.status === scout.status)
    const completedIndex = currentStepIndex === -1 ? -1 : currentStepIndex

    // Card styling based on status
    const cardBgColor = isRejected ? 'bg-slate-50 border-slate-200' : 'bg-white border-emerald-100'
    const cardBorderColor = scout.status === 'hired' ? 'border-emerald-500 ring-1 ring-emerald-500' : ''

    return (
        <Card className={`overflow-hidden transition-all duration-300 ${cardBgColor} ${cardBorderColor}`}>
            <CardContent className="p-5">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">

                    {/* Left: Company & Status Display */}
                    <div className="flex-shrink-0 space-y-3">
                        <div className="flex items-center gap-2 text-sm text-slate-500 font-medium">
                            <Building2 className="w-4 h-4" />
                            <span>{scout.companyName}</span>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                            <Badge
                                variant="outline"
                                className={`font-bold ${getStatusColor(scout.status)}`}
                            >
                                {getStatusLabel(scout.status)}
                            </Badge>

                            <div className="text-xs text-slate-400 flex items-center">
                                <Clock className="w-3 h-3 mr-1" />
                                最終更新: {new Date(scout.updatedAt).toLocaleDateString()}
                            </div>

                            <Link to={`/scouts/${scout.id}`}>
                                <Button variant="ghost" size="sm" className="gap-1 text-blue-600 hover:text-blue-700">
                                    <ExternalLink className="w-3.5 h-3.5" />
                                    詳細・ステータス変更
                                </Button>
                            </Link>
                        </div>
                    </div>

                    {/* Right: Progress Visualizer */}
                    <div className="flex-1 max-w-lg w-full">
                        {isRejected ? (
                            // Rejected State UI
                            <div className="flex items-center justify-center p-3 bg-slate-100 rounded-lg text-slate-500 text-sm font-medium">
                                <AlertCircle className="w-4 h-4 mr-2" />
                                選考プロセスは終了しました（辞退/不採用）
                            </div>
                        ) : (
                            // Happy Path Stepper
                            <div className="relative">
                                {/* Track Line */}
                                <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-100 -translate-y-1/2 rounded-full" />
                                <div
                                    className="absolute top-1/2 left-0 h-1 bg-emerald-500 -translate-y-1/2 rounded-full transition-all duration-500 ease-in-out"
                                    style={{ width: `${(Math.max(0, completedIndex) / (HAPPY_PATH.length - 1)) * 100}%` }}
                                />

                                {/* Steps */}
                                <div className="relative flex justify-between">
                                    {HAPPY_PATH.map((step, index) => {
                                        const isCompleted = index <= completedIndex
                                        const isActive = index === completedIndex

                                        return (
                                            <div key={step.status} className="flex flex-col items-center gap-2 cursor-default group">
                                                {/* Circle Indicator */}
                                                <div
                                                    className={`
                                                        w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 z-10 transition-all duration-300
                                                        ${isActive
                                                            ? 'bg-emerald-600 border-emerald-600 text-white scale-110 shadow-md ring-4 ring-emerald-50'
                                                            : isCompleted
                                                                ? 'bg-emerald-500 border-emerald-500 text-white'
                                                                : 'bg-white border-slate-200 text-slate-300'
                                                        }
                                                    `}
                                                >
                                                    {isCompleted ? <Check className="w-4 h-4" /> : index + 1}
                                                </div>

                                                {/* Label */}
                                                <span
                                                    className={`
                                                        text-xs font-medium transition-colors duration-300 absolute top-10 whitespace-nowrap
                                                        ${isActive ? 'text-emerald-700 font-bold' : isCompleted ? 'text-emerald-600' : 'text-slate-400'}
                                                    `}
                                                >
                                                    {step.label}
                                                </span>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

