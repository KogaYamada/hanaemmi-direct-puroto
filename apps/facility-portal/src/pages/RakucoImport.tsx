import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from '@/components/ui/table'
import { rakucoFacilities, getUsersByFacility, getFacilityName, type RakucoUser } from '@/data/rakucoMock'
import { Building2, Users, CheckCircle2, ArrowRight, ArrowLeft, Loader2, Edit, UserPlus, ArrowUpFromLine } from 'lucide-react'
import { toast } from 'sonner'

type Step = 1 | 2 | 3 | 4

export default function RakucoImport() {
    const navigate = useNavigate()
    const [currentStep, setCurrentStep] = useState<Step>(1)
    const [selectedFacilityIds, setSelectedFacilityIds] = useState<Set<string>>(new Set())
    const [selectedUserIds, setSelectedUserIds] = useState<Set<string>>(new Set())
    const [isImporting, setIsImporting] = useState(false)
    const [importProgress, setImportProgress] = useState(0)
    const [importedUsers, setImportedUsers] = useState<RakucoUser[]>([])

    // 複数事業所から全利用者を取得
    const facilityUsers = Array.from(selectedFacilityIds).flatMap(id => getUsersByFacility(id))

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

    const toggleFacilitySelection = (facilityId: string) => {
        const newSet = new Set(selectedFacilityIds)
        if (newSet.has(facilityId)) {
            newSet.delete(facilityId)
            // この事業所の利用者をselectedUserIdsからも削除
            const usersToRemove = getUsersByFacility(facilityId).map(u => u.id)
            const newUserSet = new Set(selectedUserIds)
            usersToRemove.forEach(id => newUserSet.delete(id))
            setSelectedUserIds(newUserSet)
        } else {
            newSet.add(facilityId)
        }
        setSelectedFacilityIds(newSet)
    }

    const handleSelectAllFacilities = () => {
        if (selectedFacilityIds.size === rakucoFacilities.length) {
            setSelectedFacilityIds(new Set())
            setSelectedUserIds(new Set())
        } else {
            setSelectedFacilityIds(new Set(rakucoFacilities.map(f => f.id)))
        }
    }

    const handleSelectAllUsers = () => {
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
        navigate('/')
    }

    const canProceed = () => {
        switch (currentStep) {
            case 1: return selectedFacilityIds.size > 0
            case 2: return selectedUserIds.size > 0
            case 3: return !isImporting
            case 4: return true
            default: return false
        }
    }

    const getDisabilityBadgeColor = (type: string) => {
        switch (type) {
            case '精神障害': return 'bg-purple-50 text-purple-700'
            case '発達障害': return 'bg-amber-50 text-amber-700'
            case '身体障害': return 'bg-blue-50 text-blue-700'
            case '知的障害': return 'bg-emerald-50 text-emerald-700'
            default: return 'bg-slate-50 text-slate-700'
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
                <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                        <Building2 className="w-5 h-5 text-emerald-600" />
                        インポート元の事業所を選択（複数選択可）
                    </CardTitle>
                    <Button variant="outline" size="sm" onClick={handleSelectAllFacilities}>
                        {selectedFacilityIds.size === rakucoFacilities.length ? '全解除' : '全選択'}
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <div className="space-y-3">
                    {rakucoFacilities.map((facility) => {
                        const userCount = getUsersByFacility(facility.id).length
                        const isSelected = selectedFacilityIds.has(facility.id)
                        return (
                            <div
                                key={facility.id}
                                className={`flex items-center space-x-4 p-4 rounded-lg border-2 cursor-pointer transition-all ${isSelected
                                    ? 'border-emerald-500 bg-emerald-50 shadow-sm'
                                    : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                                    }`}
                                onClick={() => toggleFacilitySelection(facility.id)}
                            >
                                <Checkbox
                                    checked={isSelected}
                                    onCheckedChange={() => toggleFacilitySelection(facility.id)}
                                />
                                <Label className="flex-1 cursor-pointer">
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
                </div>
                <div className="mt-4 text-sm font-medium text-emerald-600">
                    {selectedFacilityIds.size}事業所を選択中（合計{facilityUsers.length}名）
                </div>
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
                    <Button variant="outline" size="sm" onClick={handleSelectAllUsers}>
                        {selectedUserIds.size === facilityUsers.length ? '全解除' : '全選択'}
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <div className="mb-4 text-sm font-medium text-emerald-600">
                    {selectedUserIds.size}名選択中
                </div>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-12"></TableHead>
                            <TableHead>氏名</TableHead>
                            <TableHead>所属事業所</TableHead>
                            <TableHead>年齢</TableHead>
                            <TableHead>性別</TableHead>
                            <TableHead>障害種別</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {facilityUsers.map((user) => (
                            <TableRow
                                key={user.id}
                                className={`cursor-pointer ${selectedUserIds.has(user.id) ? 'bg-emerald-50' : ''}`}
                                onClick={() => toggleUserSelection(user.id)}
                            >
                                <TableCell>
                                    <Checkbox
                                        checked={selectedUserIds.has(user.id)}
                                        onCheckedChange={() => toggleUserSelection(user.id)}
                                    />
                                </TableCell>
                                <TableCell className="font-medium">
                                    {user.lastName} {user.firstName}
                                </TableCell>
                                <TableCell className="text-sm text-slate-600">
                                    {getFacilityName(user.facilityId)}
                                </TableCell>
                                <TableCell>{user.age}歳</TableCell>
                                <TableCell>{user.gender}</TableCell>
                                <TableCell>
                                    <Badge variant="secondary" className={getDisabilityBadgeColor(user.disabilityType)}>
                                        {user.disabilityType}
                                    </Badge>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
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
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>氏名</TableHead>
                            <TableHead>年齢</TableHead>
                            <TableHead>性別</TableHead>
                            <TableHead>障害種別</TableHead>
                            <TableHead className="w-24">操作</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {importedUsers.map((user) => (
                            <TableRow key={user.id}>
                                <TableCell className="font-medium">
                                    {user.lastName} {user.firstName}
                                </TableCell>
                                <TableCell>{user.age}歳</TableCell>
                                <TableCell>{user.gender}</TableCell>
                                <TableCell>
                                    <Badge variant="secondary" className={getDisabilityBadgeColor(user.disabilityType)}>
                                        {user.disabilityType}
                                    </Badge>
                                </TableCell>
                                <TableCell>
                                    <Link to={`/candidates/new?from=rakuco&id=${user.id}`}>
                                        <Button variant="ghost" size="sm" className="text-blue-600 gap-1">
                                            <Edit className="w-4 h-4" /> 確認・登録
                                        </Button>
                                    </Link>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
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
