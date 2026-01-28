import { Outlet, Link, useLocation } from 'react-router-dom'
import { Building2, Users, Plus, Inbox } from 'lucide-react'
import { Button } from '@/components/ui/button'

function App() {
    const location = useLocation()

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Header */}
            <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                            <Building2 className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h1 className="text-lg font-bold text-slate-800">事業所管理ポータル</h1>
                            <p className="text-xs text-slate-400">はなえみダイレクト</p>
                        </div>
                    </div>

                    <nav className="flex items-center gap-4">
                        <Link to="/scouts">
                            <Button
                                variant={location.pathname === '/scouts' ? 'secondary' : 'ghost'}
                                size="sm"
                                className="gap-2"
                            >
                                <Inbox className="w-4 h-4" />
                                選考一覧
                            </Button>
                        </Link>

                        <Link to="/">
                            <Button
                                variant={location.pathname === '/' ? 'secondary' : 'ghost'}
                                size="sm"
                                className="gap-2"
                            >
                                <Users className="w-4 h-4" />
                                求職者一覧
                            </Button>
                        </Link>

                        <Link to="/candidates/new">
                            <Button size="sm" className="gap-2 bg-emerald-600 hover:bg-emerald-700">
                                <Plus className="w-4 h-4" />
                                新規登録
                            </Button>
                        </Link>
                    </nav>
                </div>
            </header>

            {/* Main Content */}
            <main>
                <Outlet />
            </main>
        </div>
    )
}

export default App
