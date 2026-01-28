import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import {
    ArrowLeft,
    FileCheck,
    CheckCircle,
    XCircle,
    Eye,
    EyeOff,
    AlertCircle
} from 'lucide-react'
import { toast } from 'sonner'
import { currentUser } from '@/data/userMock'

export default function Consent() {
    const navigate = useNavigate()
    const [consentStatus, setConsentStatus] = useState(currentUser.consentStatus)
    const [agreed, setAgreed] = useState(false)

    const isPublic = consentStatus === 'agreed'

    const handleEnable = () => {
        if (!agreed) {
            toast.error('同意にチェックを入れてください')
            return
        }
        setConsentStatus('agreed')
        toast.success('プロフィールを公開しました')
    }

    const handleDisable = () => {
        setConsentStatus('revoked')
        toast.success('プロフィールを非公開にしました')
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
            {/* ヘッダー */}
            <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
                <div className="max-w-lg mx-auto px-4 py-3 flex items-center gap-3">
                    <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                    <h1 className="text-lg font-bold text-slate-800">掲載許可</h1>
                </div>
            </header>

            <main className="max-w-lg mx-auto px-4 py-6 space-y-6">
                {/* 現在のステータス */}
                <Card className={`border-0 shadow-lg ${isPublic ? 'bg-emerald-50' : 'bg-slate-100'}`}>
                    <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                {isPublic ? (
                                    <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                                        <Eye className="w-6 h-6 text-emerald-600" />
                                    </div>
                                ) : (
                                    <div className="w-12 h-12 bg-slate-200 rounded-full flex items-center justify-center">
                                        <EyeOff className="w-6 h-6 text-slate-500" />
                                    </div>
                                )}
                                <div>
                                    <div className="font-semibold text-lg">
                                        {isPublic ? '公開中' : '非公開'}
                                    </div>
                                    <div className="text-sm text-slate-600">
                                        {isPublic ? '企業があなたのプロフィールを見ることができます' : '企業にプロフィールは表示されません'}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* 説明 */}
                <Card className="border-0 shadow-lg">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-base flex items-center gap-2">
                            <FileCheck className="w-5 h-5 text-indigo-600" />
                            掲載許可について
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-slate-700">
                            掲載許可をすると、企業があなたのプロフィールを見て、スカウトを送ることができるようになります。
                        </p>

                        <div className="bg-blue-50 rounded-xl p-4">
                            <div className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
                                <CheckCircle className="w-4 h-4" />
                                企業に公開される情報
                            </div>
                            <ul className="text-sm text-blue-700 space-y-1 ml-6 list-disc">
                                <li>イニシャル（本名は非公開）</li>
                                <li>年齢・性別</li>
                                <li>お住まいの地域（市区町村まで）</li>
                                <li>障害種別・等級</li>
                                <li>スキル・得意なこと</li>
                                <li>出勤率などの実績</li>
                            </ul>
                        </div>

                        <div className="bg-amber-50 rounded-xl p-4">
                            <div className="font-semibold text-amber-800 mb-2 flex items-center gap-2">
                                <XCircle className="w-4 h-4" />
                                企業に公開されない情報
                            </div>
                            <ul className="text-sm text-amber-700 space-y-1 ml-6 list-disc">
                                <li>本名（応募するまで非公開）</li>
                                <li>詳しい住所</li>
                                <li>電話番号・メールアドレス</li>
                                <li>所属している事業所名</li>
                            </ul>
                        </div>

                        <div className="bg-slate-50 rounded-xl p-4">
                            <div className="font-semibold text-slate-800 mb-2 flex items-center gap-2">
                                <AlertCircle className="w-4 h-4" />
                                ご注意
                            </div>
                            <p className="text-sm text-slate-600">
                                掲載許可はいつでも変更できます。非公開にすると、新しいスカウトは届かなくなりますが、すでに届いているスカウトへの応募は可能です。
                            </p>
                        </div>
                    </CardContent>
                </Card>

                {/* アクション */}
                {!isPublic ? (
                    <Card className="border-0 shadow-lg">
                        <CardContent className="p-4 space-y-4">
                            <div className="flex items-start space-x-3">
                                <Checkbox
                                    id="agree"
                                    checked={agreed}
                                    onCheckedChange={(checked) => setAgreed(checked === true)}
                                    className="mt-1"
                                />
                                <Label htmlFor="agree" className="text-sm text-slate-700 leading-relaxed">
                                    上記の内容を理解し、プロフィールを企業に公開することに同意します
                                </Label>
                            </div>
                            <Button
                                className="w-full h-12 text-base bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600"
                                onClick={handleEnable}
                            >
                                <Eye className="w-5 h-5 mr-2" />
                                プロフィールを公開する
                            </Button>
                        </CardContent>
                    </Card>
                ) : (
                    <Card className="border-0 shadow-lg">
                        <CardContent className="p-4">
                            <Button
                                variant="outline"
                                className="w-full h-12 text-base border-2"
                                onClick={handleDisable}
                            >
                                <EyeOff className="w-5 h-5 mr-2" />
                                プロフィールを非公開にする
                            </Button>
                        </CardContent>
                    </Card>
                )}
            </main>
        </div>
    )
}
