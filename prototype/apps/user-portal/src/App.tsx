import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'sonner'
import Login from './pages/Login'
import Home from './pages/Home'
import ScoutList from './pages/ScoutList'
import ScoutDetail from './pages/ScoutDetail'
import Consent from './pages/Consent'
import Profile from './pages/Profile'
import './App.css'

// 簡易的な認証チェック（プロトタイプ用）
const isAuthenticated = () => {
    return localStorage.getItem('user_authenticated') === 'true'
}

// 認証が必要なルートのラッパー
function ProtectedRoute({ children }: { children: React.ReactNode }) {
    if (!isAuthenticated()) {
        return <Navigate to="/login" replace />
    }
    return <>{children}</>
}

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/" element={
                    <ProtectedRoute>
                        <Home />
                    </ProtectedRoute>
                } />
                <Route path="/scouts" element={
                    <ProtectedRoute>
                        <ScoutList />
                    </ProtectedRoute>
                } />
                <Route path="/scouts/:id" element={
                    <ProtectedRoute>
                        <ScoutDetail />
                    </ProtectedRoute>
                } />
                <Route path="/consent" element={
                    <ProtectedRoute>
                        <Consent />
                    </ProtectedRoute>
                } />
                <Route path="/profile" element={
                    <ProtectedRoute>
                        <Profile />
                    </ProtectedRoute>
                } />
            </Routes>
            <Toaster position="top-right" richColors />
        </BrowserRouter>
    )
}

export default App
