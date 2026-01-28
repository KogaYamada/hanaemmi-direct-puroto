import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import CandidateList from './pages/CandidateList'
import CandidateDetail from './pages/CandidateDetail'
import { CandidateRegister } from './pages/CandidateRegister'
import ScoutManagementList from './pages/ScoutManagementList'
import ScoutManagementDetail from './pages/ScoutManagementDetail'
import { Toaster } from "@/components/ui/sonner"

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CandidateList />} />
        <Route path="/candidate/register" element={<CandidateRegister />} />
        <Route path="/candidate/:id" element={<CandidateDetail />} />
        <Route path="/scouts" element={<ScoutManagementList />} />
        <Route path="/scouts/:id" element={<ScoutManagementDetail />} />
      </Routes>
      <Toaster />
    </BrowserRouter>
  </StrictMode>,
)
