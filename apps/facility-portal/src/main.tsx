import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from '@/components/ui/sonner'
import './index.css'
import App from './App'
import CandidateList from './pages/CandidateList'
import CandidateDetail from './pages/CandidateDetail'
import CandidateEdit from './pages/CandidateEdit'
import CandidateNew from './pages/CandidateNew'
import RakucoImport from './pages/RakucoImport'

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<App />}>
                    <Route index element={<CandidateList />} />
                    <Route path="candidates/:id" element={<CandidateDetail />} />
                    <Route path="candidates/:id/edit" element={<CandidateEdit />} />
                    <Route path="candidates/new" element={<CandidateNew />} />
                    <Route path="import/rakuco" element={<RakucoImport />} />
                </Route>
            </Routes>
            <Toaster richColors position="top-right" />
        </BrowserRouter>
    </StrictMode>,
)
