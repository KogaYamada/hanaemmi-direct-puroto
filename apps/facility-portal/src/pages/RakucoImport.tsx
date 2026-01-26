import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Input } from '@/components/ui/input'
import { rakucoFacilities, getUsersByFacility, type RakucoUser } from '@/data/rakucoMock'
import { Building2, Users, CheckCircle2, ArrowRight, ArrowLeft, Download, Loader2, Edit, UserPlus, Search, ArrowUpFromLine } from 'lucide-react'
import { toast } from 'sonner'

type Step = 1 | 2 | 3 | 4

export default function RakucoImport() {
    const navigate = useNavigate()
    const [currentStep, setCurrentStep] = useState<Step>(1)
    const [selectedFacilityId, setSelectedFacilityId] = useState<string>('')
    const [selectedUserIds, setSelectedUserIds] = useState<Set<string>>(new Set())
    const [isImporting, setIsImporting] = useState(false)
    const [importProgress, setImportProgress] = useState(0)
    const [importedUsers, setImportedUsers] = useState<RakucoUser[]>([])

    const facilityUsers = selectedFacilityId ? getUsersByFacility(selectedFacilityId) : []
    const selectedFacility = rakucoFacilities.find(f => f.id === selectedFacilityId)

    const handleNext = () => {
        if (currentStep < 4) {
            if (currentStep === 2) {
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
        toast.success(`${importedUsers.length}名の求職者を登録しました`)
        navigate('/candidates')
    }

    const canProceed = () => {
        switch (currentStep) {
            case 1: return selectedFacilityId !== ''
            case 2: return selectedUserIds.size > 0
            case 3: return !isImporting
            case 4: return true
            default: return false
        }
    }

    const renderStepIndicator = () => (
        <div className="flex items-center justify-center gap-2 mb-8">
            {[
                { num: 1, label: '事業所選択' },
                { num: 2, label: '利用者選択' },
                { num: 3, label: '取り込み' },
                { num: 4, label: '確認・登録' }
            ].map((step, index) => (
                <div key={step.num} className="flex items-center">
                    <div className="flex flex-col items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${currentStep === step.num
                                ? 'bg-emerald-500 text-white shadow-lg'
                                : currentStep > step.num
                                    ? 'bg-emerald-100 text-emerald-700'
                                    : 'bg-slate-100 text-slate-400'
                            }`}>
                            {currentStep > step.num ? <CheckCircle2 className="w-5 h-5" /> : step.num}
                        </div>
                        <span className={`text-xs mt-1 ${currentStep >= step.num ? 'text-slate-700' : 'text-slate-400'}`}>
                            {step.label}
                        </span>
                    </div>
                    {index < 3 && (
                        <div className={`w-16 h-0.5 mx-2 mt-[-1rem] ${currentStep > step.num ? 'bg-emerald-300' : 'bg-slate-200'}`} />
                    )}
                </div>
            ))}
        </div>
    )

    const renderStep1 = () => (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-emerald-600" />
                    インポート元の事業所を選択
                </CardTitle>
            </CardHeader>
            <CardContent>
                <RadioGroup value={selectedFacilityId} onValueChange={setSelectedFacilityId} className="space-y-3">
                    {rakucoFacilities.map((facility) => {
                        const userCount = getUsersByFacility(facility.id).length
                        return (
                            <div
                                key={facility.id}
                                className={`flex items-center space-x-4 p-4 rounded-lg border-2 cursor-pointer transition-all ${selectedFacilityId === facility.id
                                        ? 'border-emerald-500 bg-emerald-50 shadow-sm'
                                        : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                                    }`}
                                onClick={() => setSelectedFacilityId(facility.id)}
                            >
                                <RadioGroupItem value={facility.id} id={facility.id} />
                                <Label htmlFor={facility.id} className="flex-1 cursor-pointer">
                                    <div className="font-semibold text-slate-800 text-lg">{facility.name}</div>
                                    <div className="text-sm text-slate-500 flex items-center gap-4 mt-1">
                                        <span className="bg-slate-100 px-2 py-0.5 rounded">{facility.type}</span>
                                        <span>{facility.address}</span>
                                    </div>
                                </Label>
                                <Badge className="bg-emerald-100 text-emerald-700 text-sm px-3">
                                    <Users className="w-4 h-4 mr-1" />{userCount}名
                                </Badge>
                            </div>
                        )
                    })}
                </RadioGroup>
            </CardContent>
        </Card>
    )

    const renderStep2 = () => (
        <Card>
            <CardHeader>
                <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                        <Users className="w-5 h-5 text-emerald-600" />
                        インポートする利用者を選択
                    </CardTitle>
                    <div className="flex items-center gap-3">
                        <span className="text-sm text-slate-500">
                            {selectedFacility?.name}
                        </span>
                        <Button variant="outline" size="sm" onClick={handleSelectAll}>
                            {selectedUserIds.size === facilityUsers.length ? '全解除' : '全選択'}
                        </Button>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <div className="mb-4 text-sm font-medium text-emerald-600">
                    {selectedUserIds.size}名選択中
                </div>
                <div className="grid md:grid-cols-2 gap-3">
                    {facilityUsers.map((user) => (
                        <div
                            key={user.id}
                            className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${selectedUserIds.has(user.id)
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
                                <div className="font-semibold text-slate-800">
                                    {user.lastName} {user.firstName}
                                    <span className="text-xs text-slate-400 font-normal ml-2">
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
            </CardContent>
        </Card>
    )

    const renderStep3 = () => (
        <Card>
            <CardContent className="py-16">
                <div className="flex flex-col items-center justify-center">
                    {isImporting ? (
                        <>
                            <Loader2 className="w-16 h-16 text-emerald-500 animate-spin mb-6" />
                            <p className="text-xl font-semibold text-slate-700 mb-4">
                                Rakucoからデータを取得中...
                            </p>
                            <div className="w-full max-w-md">
                                <Progress value={importProgress} className="h-3" />
                                <p className="text-center text-sm text-slate-500 mt-2">{importProgress}%</p>
                            </div>
                        </>
                    ) : (
                        <>
                            <CheckCircle2 className="w-16 h-16 text-emerald-500 mb-6" />
                            <p className="text-xl font-semibold text-slate-700">
                                インポート完了！
                            </p>
                        </>
                    )}
                </div>
            </CardContent>
        </Card>
    )

    const renderStep4 = () => (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    {importedUsers.length}名のデータを取得しました
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {importedUsers.map((user) => (
                        <div key={user.id} className="flex items-start justify-between p-4 bg-slate-50 rounded-lg border">
                            <div className="flex-1">
                                <div className="font-semibold text-slate-800 text-lg">
                                    {user.lastName} {user.firstName}
                                    <Badge className="ml-2" variant="secondary">
                                        {user.disabilityType}
                                    </Badge>
                                </div>
                                <div className="text-sm text-slate-500 mt-1">
                                    {user.age}歳 / {user.gender} / 出勤率 {user.attendanceRate}%
                                </div>
                                <div className="flex flex-wrap gap-1 mt-2">
                                    {user.desiredJobs.slice(0, 4).map((job, i) => (
                                        <Badge key={i} variant="outline" className="text-xs">
                                            {job}
                                        </Badge>
                                    ))}
                                </div>
                                <div className="flex flex-wrap gap-1 mt-2">
                                    {user.skills.slice(0, 3).map((skill, i) => (
                                        <span key={i} className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <Button variant="ghost" size="sm" className="text-blue-600">
                                <Edit className="w-4 h-4 mr-1" /> 編集
                            </Button>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    )

    return (
        <div className="max-w-4xl mx-auto px-4 md:px-6 py-8">
            {/* Page Header */}
            <div className="mb-8">
                <div className="flex items-center gap-3 mb-2">
                    <ArrowUpFromLine className="w-6 h-6 text-emerald-600" />
                    <h2 className="text-2xl font-bold text-slate-800">Rakucoからインポート</h2>
                </div>
                <p className="text-slate-500">Rakucoに登録されている利用者を求職者として取り込みます</p>
            </div>

            {renderStepIndicator()}

            <div className="mb-8">
                {currentStep === 1 && renderStep1()}
                {currentStep === 2 && renderStep2()}
                {currentStep === 3 && renderStep3()}
                {currentStep === 4 && renderStep4()}
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-between">
                {currentStep > 1 && currentStep < 4 && !isImporting ? (
                    <Button variant="outline" onClick={handleBack} size="lg">
                        <ArrowLeft className="w-4 h-4 mr-2" /> 戻る
                    </Button>
                ) : (
                    <div />
                )}

                {currentStep < 3 && (
                    <Button
                        onClick={handleNext}
                        disabled={!canProceed()}
                        size="lg"
                        className="bg-emerald-600 hover:bg-emerald-700"
                    >
                        {currentStep === 2 ? '取り込み開始' : '次へ'}
                        <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                )}
                {currentStep === 4 && (
                    <Button
                        onClick={handleRegister}
                        size="lg"
                        className="bg-emerald-600 hover:bg-emerald-700"
                    >
                        <UserPlus className="w-4 h-4 mr-2" />
                        求職者として登録
                    </Button>
                )}
            </div>
        </div>
    )
}
