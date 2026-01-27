export type ScoutStatus =
    | 'scout_received'
    | 'in_progress'
    | 'hired'
    | 'rejected'

export interface Scout {
    id: string
    candidateId: string
    companyId: string
    companyName: string
    status: ScoutStatus
    message?: string // Optional: Keep for data compatibility but won't use in UI
    sentAt: string
    updatedAt: string
}

export const scouts: Scout[] = [
    // 山田太郎 (RKC-2026-0042) - 3社からスカウト
    {
        id: 'sc-001',
        candidateId: 'RKC-2026-0042',
        companyId: 'comp-001',
        companyName: 'B型事業所 リワークセンター東京',
        status: 'scout_received',
        message: 'はじめまして。プロフィールを拝見し、ぜひ一度お話しできればと思いスカウトをお送りしました。',
        sentAt: '2026-01-20T10:00:00Z',
        updatedAt: '2026-01-20T10:00:00Z'
    },
    {
        id: 'sc-005',
        candidateId: 'RKC-2026-0042',
        companyId: 'comp-002',
        companyName: '就労移行支援 オリーブ',
        status: 'in_progress',
        message: 'データ入力のスキルを活かせるお仕事があります。ぜひ見学にいらしてください。',
        sentAt: '2026-01-18T09:00:00Z',
        updatedAt: '2026-01-22T14:00:00Z'
    },
    {
        id: 'sc-006',
        candidateId: 'RKC-2026-0042',
        companyId: 'comp-004',
        companyName: 'A型事業所 ワークサポート新宿',
        status: 'hired',
        message: '長期的にお仕事していただける方を探しています。',
        sentAt: '2025-12-15T11:00:00Z',
        updatedAt: '2026-01-10T10:00:00Z'
    },
    // 鈴木美咲 (RKC-2026-0058)
    {
        id: 'sc-002',
        candidateId: 'RKC-2026-0058',
        companyId: 'comp-001',
        companyName: 'B型事業所 リワークセンター東京',
        status: 'in_progress',
        sentAt: '2026-01-18T14:30:00Z',
        updatedAt: '2026-01-21T09:15:00Z'
    },
    // 佐々木健太 (RKC-2026-0063) - 2社からスカウト
    {
        id: 'sc-003',
        candidateId: 'RKC-2026-0063',
        companyId: 'comp-002',
        companyName: '就労移行支援 オリーブ',
        status: 'hired',
        sentAt: '2025-12-10T09:00:00Z',
        updatedAt: '2026-01-15T11:00:00Z'
    },
    {
        id: 'sc-007',
        candidateId: 'RKC-2026-0063',
        companyId: 'comp-005',
        companyName: '障害者就労センター 横浜',
        status: 'rejected',
        sentAt: '2025-11-20T10:00:00Z',
        updatedAt: '2025-12-05T15:00:00Z'
    },
    // 高橋大輔 (RKC-2026-0082)
    {
        id: 'sc-004',
        candidateId: 'RKC-2026-0082',
        companyId: 'comp-003',
        companyName: 'IT特化A型事業所 テックベース',
        status: 'in_progress',
        sentAt: '2026-01-22T11:00:00Z',
        updatedAt: '2026-01-25T16:00:00Z'
    }
]


export const getScoutsByCandidateId = (candidateId: string): Scout[] => {
    return scouts.filter(s => s.candidateId === candidateId)
}

export const getScoutCountByStatus = (candidateId: string) => {
    const candidateScouts = getScoutsByCandidateId(candidateId)
    return {
        total: candidateScouts.length,
        received: candidateScouts.filter(s => s.status === 'scout_received').length,
        inProgress: candidateScouts.filter(s => s.status === 'in_progress').length,
        hired: candidateScouts.some(s => s.status === 'hired')
    }
}

export const getStatusLabel = (status: ScoutStatus): string => {
    switch (status) {
        case 'scout_received': return 'スカウト受信'
        case 'in_progress': return '選考中'
        case 'hired': return '採用'
        case 'rejected': return '辞退/不採用'
        default: return status
    }
}

export const getStatusColor = (status: ScoutStatus): string => {
    switch (status) {
        case 'scout_received': return 'text-blue-600 bg-blue-50 border-blue-200'
        case 'in_progress': return 'text-amber-600 bg-amber-50 border-amber-200'
        case 'hired': return 'text-white bg-emerald-600 border-emerald-600'
        case 'rejected': return 'text-slate-500 bg-slate-100 border-slate-200'
        default: return 'text-slate-600 bg-slate-50 border-slate-200'
    }
}

// Reuse the same logic for list view display status
export type DisplayStatus = 'no_scout' | ScoutStatus

export const getCandidateDisplayStatus = (candidateId: string): DisplayStatus => {
    const scouts = getScoutsByCandidateId(candidateId)
    if (scouts.length === 0) return 'no_scout'

    // Priority: Hired > In Progress > Scout Received > Rejected
    if (scouts.some(s => s.status === 'hired')) return 'hired'
    if (scouts.some(s => s.status === 'in_progress')) return 'in_progress'
    if (scouts.some(s => s.status === 'scout_received')) return 'scout_received'

    return 'rejected'
}

export const getDisplayStatusLabel = (status: DisplayStatus): string => {
    if (status === 'no_scout') return 'スカウト未受信'
    return getStatusLabel(status)
}

export const getDisplayStatusBadgeVariant = (status: DisplayStatus): string => {
    if (status === 'no_scout') return 'text-slate-400 font-normal bg-slate-50 border-slate-200'
    return getStatusColor(status as ScoutStatus) // Logic is compatible
}
