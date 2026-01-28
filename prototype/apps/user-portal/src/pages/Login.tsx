import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Mail, Key, Sparkles, CheckCircle } from 'lucide-react'
import { toast } from 'sonner'

export default function Login() {
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [userId, setUserId] = useState('')
    const [password, setPassword] = useState('')
    const [magicLinkSent, setMagicLinkSent] = useState(false)

    const handleMagicLink = (e: React.FormEvent) => {
        e.preventDefault()
        if (!email) {
            toast.error('メールアドレスを入力してください')
            return
        }
        setMagicLinkSent(true)
        toast.success('ログインリンクを送信しました')

        // プロトタイプ用: 3秒後に自動ログイン
        setTimeout(() => {
            localStorage.setItem('user_authenticated', 'true')
            navigate('/')
        }, 2000)
    }

    const handlePasswordLogin = (e: React.FormEvent) => {
        e.preventDefault()
        if (!userId || !password) {
            toast.error('IDとパスワードを入力してください')
            return
        }

        // プロトタイプ用: 任意の入力でログイン可能
        localStorage.setItem('user_authenticated', 'true')
        toast.success('ログインしました')
        navigate('/')
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                {/* ロゴ・タイトル */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-lg mb-4">
                        <Sparkles className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-2xl font-bold text-slate-800">はなえみダイレクト</h1>
                    <p className="text-slate-600 mt-1">マイページ</p>
                </div>

                {magicLinkSent ? (
                    <Card className="shadow-xl border-0">
                        <CardContent className="p-8 text-center">
                            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <CheckCircle className="w-8 h-8 text-emerald-600" />
                            </div>
                            <h2 className="text-xl font-bold text-slate-800 mb-2">メールを送信しました</h2>
                            <p className="text-slate-600 mb-4">
                                <span className="font-medium">{email}</span> 宛に<br />
                                ログインリンクを送信しました
                            </p>
                            <p className="text-sm text-slate-500">
                                メールに記載されたリンクをクリックして<br />
                                ログインしてください
                            </p>
                            <p className="text-xs text-indigo-600 mt-4 animate-pulse">
                                （プロトタイプ：自動でログインします...）
                            </p>
                        </CardContent>
                    </Card>
                ) : (
                    <Card className="shadow-xl border-0">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-lg">ログイン</CardTitle>
                            <CardDescription>
                                お好きな方法でログインしてください
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="pt-4">
                            <Tabs defaultValue="magic-link" className="w-full">
                                <TabsList className="grid w-full grid-cols-2 mb-4">
                                    <TabsTrigger value="magic-link" className="gap-2">
                                        <Mail className="w-4 h-4" />
                                        メール
                                    </TabsTrigger>
                                    <TabsTrigger value="password" className="gap-2">
                                        <Key className="w-4 h-4" />
                                        ID・パスワード
                                    </TabsTrigger>
                                </TabsList>

                                <TabsContent value="magic-link">
                                    <form onSubmit={handleMagicLink} className="space-y-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="email">メールアドレス</Label>
                                            <Input
                                                id="email"
                                                type="email"
                                                placeholder="example@email.com"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                className="h-12 text-base"
                                            />
                                        </div>
                                        <Button type="submit" className="w-full h-12 text-base bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                                            ログインリンクを送信
                                        </Button>
                                        <p className="text-xs text-slate-500 text-center">
                                            メールアドレスにログインリンクが届きます
                                        </p>
                                    </form>
                                </TabsContent>

                                <TabsContent value="password">
                                    <form onSubmit={handlePasswordLogin} className="space-y-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="userId">利用者ID</Label>
                                            <Input
                                                id="userId"
                                                type="text"
                                                placeholder="RKC-2026-0042"
                                                value={userId}
                                                onChange={(e) => setUserId(e.target.value)}
                                                className="h-12 text-base"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="password">パスワード</Label>
                                            <Input
                                                id="password"
                                                type="password"
                                                placeholder="パスワード"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                className="h-12 text-base"
                                            />
                                        </div>
                                        <Button type="submit" className="w-full h-12 text-base bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                                            ログイン
                                        </Button>
                                        <button type="button" className="w-full text-sm text-indigo-600 hover:underline">
                                            パスワードをお忘れですか？
                                        </button>
                                    </form>
                                </TabsContent>
                            </Tabs>
                        </CardContent>
                    </Card>
                )}

                <p className="text-center text-xs text-slate-500 mt-6">
                    © 2026 はなえみダイレクト - SOCT
                </p>
            </div>
        </div>
    )
}
