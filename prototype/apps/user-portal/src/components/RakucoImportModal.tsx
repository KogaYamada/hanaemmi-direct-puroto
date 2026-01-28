import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { rakucoFacilities, rakucoUsers, getUsersByFacility, type RakucoFacility, type RakucoUser } from '@/data/rakucoMock'
import { Building2, Users, CheckCircle2, ArrowRight, ArrowLeft, Download, Loader2, Edit, UserPlus } from 'lucide-react'
import { toast } from 'sonner'

interface RakucoImportModalProps {
    isOpen: boolean
    onClose: () => void
    onImportComplete: (users: RakucoUser[]) => void
}

type Step = 1 | 2 | 3 | 4

export default function RakucoImportModal({ isOpen, onClose, onImportComplete }: RakucoImportModalProps) {
    const [currentStep, setCurrentStep] = useState<Step>(1)
    const [selectedFacilityId, setSelectedFacilityId] = useState<string>('')
    const [selectedUserIds, setSelectedUserIds] = useState<Set<string>>(new Set())
    const [isImporting, setIsImporting] = useState(false)
    const [importProgress, setImportProgress] = useState(0)
    const [importedUsers, setImportedUsers] = useState<RakucoUser[]>([])

    const facilityUsers = selectedFacilityId ? getUsersByFacility(selectedFacilityId) : []
    const selectedFacility = rakucoFacilities.find(f => f.id === selectedFacilityId)

    const handleClose = () => {
        // Reset state
        setCurrentStep(1)
        setSelectedFacilityId('')
        setSelectedUserIds(new Set())
        setIsImporting(false)
        setImportProgress(0)
        setImportedUsers([])
        onClose()
    }

    const handleNext = () => {
        if (currentStep < 4) {
            if (currentStep === 2) {
                // Start import simulation
                handleImport()
            } else {
                setCurrentStep((currentStep + 1) as Step)
            }
        }
    }

    const handleBack = () => {
        if (currentStep > 1) {
            setCurrentStep((currentStep - 1) as Step)
        }
    }

    const handleImport = async () => {
        setCurrentStep(3)
        setIsImporting(true)
        setImportProgress(0)

        const selectedUsers = facilityUsers.filter(u => selectedUserIds.has(u.id))

        // Simulate import progress
        for (let i = 0; i <= 100; i += 10) {
            await new Promise(resolve => setTimeout(resolve, 150))
            setImportProgress(i)
        }

        setImportedUsers(selectedUsers)
        setIsImporting(false)
        setCurrentStep(4)
    }

    const handleSelectAll = () => {
        if (selectedUserIds.size === facilityUsers.length) {
            setSelectedUserIds(new Set())
        } else {
            setSelectedUserIds(new Set(facilityUsers.map(u => u.id)))
        }
    }

    const toggleUserSelection = (userId: string) => {
        const newSet = new Set(selectedUserIds)
        if (newSet.has(userId)) {
            newSet.delete(userId)
        } else {
            newSet.add(userId)
        }
        setSelectedUserIds(newSet)
    }

    const handleRegister = () => {
        onImportComplete(importedUsers)
        toast.success(`${importedUsers.length}名の求職者を登録しました`)
        handleClose()
    }

    const canProceed = () => {
        switch (currentStep) {
            case 1:
                return selectedFacilityId !== ''
            case 2:
                return selectedUserIds.size > 0
            case 3:
                return !isImporting
            case 4:
                return true
            default:
                return false
        }
    }

    const renderStepIndicator = () => (
        <div className="flex items-center justify-center gap-2 mb-6">
            {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${currentStep === step
                            ? 'bg-emerald-500 text-white'
                            : currentStep > step
                                ? 'bg-emerald-100 text-emerald-700'
                                : 'bg-slate-100 text-slate-400'
                        }`}>
                        {currentStep > step ? <CheckCircle2 className="w-4 h-4" /> : step}
                    </div>
                    {step < 4 && (
                        <div className={`w-12 h-0.5 mx-1 ${currentStep > step ? 'bg-emerald-300' : 'bg-slate-200'}`} />
                    )}
                </div>
            ))}
        </div>
    )

    const renderStep1 = () => (
        <div className="space-y-4">
            <div className="flex items-center gap-2 text-slate-600 mb-4">
                <Building2 className="w-5 h-5" />
                <span className="font-medium">インポート元の事業所を選択してください</span>
            </div>
            <RadioGroup value={selectedFacilityId} onValueChange={setSelectedFacilityId}>
                {rakucoFacilities.map((facility) => {
                    const userCount = getUsersByFacility(facility.id).length
                    return (
                        <div
                            key={facility.id}
                            className={`flex items-center space-x-3 p-4 rounded-lg border-2 cursor-pointer transition-colors ${selectedFacilityId === facility.id
                                    ? 'border-emerald-500 bg-emerald-50'
                                    : 'border-slate-200 hover:border-slate-300'
                                }`}
                            onClick={() => setSelectedFacilityId(facility.id)}
                        >
                            <RadioGroupItem value={facility.id} id={facility.id} />
                            <Label htmlFor={facility.id} className="flex-1 cursor-pointer">
                                <div className="font-medium text-slate-800">{facility.name}</div>
                                <div className="text-sm text-slate-500 flex items-center gap-4 mt-1">
                                    <span>{facility.type}</span>
                                    <Badge variant="secondary" className="text-xs">
                                        <Users className="w-3 h-3 mr-1" />{userCount}名
                                    </Badge>
                                </div>
                            </Label>
                        </div>
                    )
                })}
            </RadioGroup>
        </div>
    )

    const renderStep2 = () => (
        <div className="space-y-4">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-slate-600">
                    <Users className="w-5 h-5" />
                    <span className="font-medium">インポートする利用者を選択</span>
                </div>
                <Button variant="outline" size="sm" onClick={handleSelectAll}>
                    {selectedUserIds.size === facilityUsers.length ? '全解除' : '全選択'}
                </Button>
            </div>
            <div className="text-sm text-slate-500 mb-2">
                {selectedFacility?.name} から {selectedUserIds.size}名選択中
            </div>
            <div className="max-h-[300px] overflow-y-auto space-y-2 pr-2">
                {facilityUsers.map((user) => (
                    <div
                        key={user.id}
                        className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${selectedUserIds.has(user.id)
                                ? 'border-emerald-500 bg-emerald-50'
                                : 'border-slate-200 hover:border-slate-300'
                            }`}
                        onClick={() => toggleUserSelection(user.id)}
                    >
                        <Checkbox
                            checked={selectedUserIds.has(user.id)}
                            onCheckedChange={() => toggleUserSelection(user.id)}
                        />
                        <div className="flex-1">
                            <div className="font-medium text-slate-800">
                                {user.lastName} {user.firstName}
                                <span className="text-xs text-slate-400 ml-2">
                                    ({user.age}歳・{user.gender})
                                </span>
                            </div>
                            <div className="flex items-center gap-2 mt-1">
                                <Badge variant="secondary" className={`text-xs ${user.disabilityType === '精神障害' ? 'bg-purple-50 text-purple-700' :
                                        user.disabilityType === '発達障害' ? 'bg-amber-50 text-amber-700' :
                                            user.disabilityType === '身体障害' ? 'bg-blue-50 text-blue-700' :
                                                'bg-emerald-50 text-emerald-700'
                                    }`}>
                                    {user.disabilityType}
                                </Badge>
                                <span className="text-xs text-slate-500">出勤率 {user.attendanceRate}%</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )

    const renderStep3 = () => (
        <div className="flex flex-col items-center justify-center py-8">
            {isImporting ? (
                <>
                    <Loader2 className="w-12 h-12 text-emerald-500 animate-spin mb-4" />
                    <p className="text-lg font-medium text-slate-700 mb-4">
                        Rakucoからデータを取得中...
                    </p>
                    <div className="w-full max-w-xs">
                        <Progress value={importProgress} className="h-2" />
                        <p className="text-center text-sm text-slate-500 mt-2">{importProgress}%</p>
                    </div>
                </>
            ) : (
                <>
                    <CheckCircle2 className="w-12 h-12 text-emerald-500 mb-4" />
                    <p className="text-lg font-medium text-slate-700">
                        インポート完了！
                    </p>
                </>
            )}
        </div>
    )

    const renderStep4 = () => (
        <div className="space-y-4">
            <div className="flex items-center gap-2 text-slate-600 mb-4">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                <span className="font-medium">{importedUsers.length}名のデータを取得しました</span>
            </div>
            <div className="max-h-[300px] overflow-y-auto space-y-3 pr-2">
                {importedUsers.map((user) => (
                    <Card key={user.id} className="border-slate-200">
                        <CardContent className="p-4">
                            <div className="flex items-start justify-between">
                                <div>
                                    <div className="font-medium text-slate-800">
                                        {user.lastName} {user.firstName}
                                        <Badge className="ml-2" variant="secondary">
                                            {user.disabilityType}
                                        </Badge>
                                    </div>
                                    <div className="text-sm text-slate-500 mt-1">
                                        {user.age}歳 / {user.gender} / 出勤率 {user.attendanceRate}%
                                    </div>
                                    <div className="flex flex-wrap gap-1 mt-2">
                                        {user.desiredJobs.slice(0, 3).map((job, i) => (
                                            <Badge key={i} variant="outline" className="text-xs">
                                                {job}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                                <Button variant="ghost" size="sm" className="text-blue-600">
                                    <Edit className="w-4 h-4 mr-1" /> 編集
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )

    const getStepTitle = () => {
        switch (currentStep) {
            case 1: return 'Step 1: 事業所選択'
            case 2: return 'Step 2: 利用者選択'
            case 3: return 'Step 3: インポート中'
            case 4: return 'Step 4: 確認・登録'
        }
    }

    return (
        <Dialog open={isOpen} onOpenChange={handleClose}>
            <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <Download className="w-5 h-5 text-emerald-600" />
                        Rakucoからインポート
                    </DialogTitle>
                    <DialogDescription>
                        {getStepTitle()}
                    </DialogDescription>
                </DialogHeader>

                {renderStepIndicator()}

                <div className="min-h-[300px]">
                    {currentStep === 1 && renderStep1()}
                    {currentStep === 2 && renderStep2()}
                    {currentStep === 3 && renderStep3()}
                    {currentStep === 4 && renderStep4()}
                </div>

                <DialogFooter className="flex justify-between gap-2">
                    {currentStep > 1 && currentStep < 4 && !isImporting && (
                        <Button variant="outline" onClick={handleBack}>
                            <ArrowLeft className="w-4 h-4 mr-2" /> 戻る
                        </Button>
                    )}
                    <div className="flex-1" />
                    {currentStep < 3 && (
                        <Button
                            onClick={handleNext}
                            disabled={!canProceed()}
                            className="bg-emerald-600 hover:bg-emerald-700"
                        >
                            {currentStep === 2 ? '取り込み開始' : '次へ'}
                            <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                    )}
                    {currentStep === 4 && (
                        <Button
                            onClick={handleRegister}
                            className="bg-emerald-600 hover:bg-emerald-700"
                        >
                            <UserPlus className="w-4 h-4 mr-2" />
                            求職者として登録
                        </Button>
                    )}
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
