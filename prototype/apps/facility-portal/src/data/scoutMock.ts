export type ScoutStatus =
    | 'scout_sent'      // スカウト送信済（企業が送信、事業所未閲覧）
    | 'viewed'          // 閲覧済
    | 'applied'         // 応募
    | 'declined'        // 辞退
    | 'in_progress'     // 選考中
    | 'hired'           // 採用
    | 'rejected'        // 不採用

export interface RecruiterProfile {
    name: string
    department?: string
    email?: string
    phoneNumber?: string
}

export interface Scout {
    id: string
    candidateId: string
    companyId: string
    companyName: string
    status: ScoutStatus
    message?: string
    sentAt: string
    viewedAt?: string
    appliedAt?: string
    updatedAt: string
    recruiter: RecruiterProfile
}

export const scouts: Scout[] = [
    // 山田太郎 (RKC-2026-0042) - 3社からスカウト
    {
        id: 'sc-001',
        candidateId: 'RKC-2026-0042',
        companyId: 'comp-001',
        companyName: 'B型事業所 リワークセンター東京',
        status: 'viewed',
        message: 'はじめまして。プロフィールを拝見し、ぜひ一度お話しできればと思いスカウトをお送りしました。',
        sentAt: '2026-01-20T10:00:00Z',
        viewedAt: '2026-01-21T09:00:00Z',
        updatedAt: '2026-01-21T09:00:00Z',
        recruiter: {
            name: '田中 一郎',
            department: '採用担当',
            email: 'tanaka@rework-tokyo.example.com',
            phoneNumber: '03-1234-5678'
        }
    },
    {
        id: 'sc-005',
        candidateId: 'RKC-2026-0042',
        companyId: 'comp-002',
        companyName: '就労移行支援 オリーブ',
        status: 'in_progress',
        message: 'データ入力のスキルを活かせるお仕事があります。ぜひ見学にいらしてください。',
        sentAt: '2026-01-18T09:00:00Z',
        viewedAt: '2026-01-18T14:00:00Z',
        appliedAt: '2026-01-19T10:00:00Z',
        updatedAt: '2026-01-22T14:00:00Z',
        recruiter: {
            name: '佐藤 花子',
            department: '支援課',
            email: 'sato@olive-work.example.com',
            phoneNumber: '03-8765-4321'
        }
    },
    {
        id: 'sc-006',
        candidateId: 'RKC-2026-0042',
        companyId: 'comp-004',
        companyName: 'A型事業所 ワークサポート新宿',
        status: 'hired',
        message: '長期的にお仕事していただける方を探しています。',
        sentAt: '2025-12-15T11:00:00Z',
        viewedAt: '2025-12-15T15:00:00Z',
        appliedAt: '2025-12-16T10:00:00Z',
        updatedAt: '2026-01-10T10:00:00Z',
        recruiter: {
            name: '鈴木 一郎',
            email: 'suzuki@work-shinjuku.example.com'
        }
    },
    // 未閲覧のスカウト（NEW）
    {
        id: 'sc-009',
        candidateId: 'RKC-2026-0042',
        companyId: 'comp-006',
        companyName: '特例子会社 サンライズ',
        status: 'scout_sent',
        message: '事務作業のお仕事があります。ご興味がありましたらご連絡ください。',
        sentAt: '2026-01-27T10:00:00Z',
        updatedAt: '2026-01-27T10:00:00Z',
        recruiter: {
            name: '山本 太郎',
            department: '人事部',
            email: 'yamamoto@sunrise.example.com',
            phoneNumber: '03-9999-8888'
        }
    },
    // 鈴木美咲 (RKC-2026-0058)
    {
        id: 'sc-002',
        candidateId: 'RKC-2026-0058',
        companyId: 'comp-001',
        companyName: 'B型事業所 リワークセンター東京',
        status: 'applied',
        sentAt: '2026-01-18T14:30:00Z',
        viewedAt: '2026-01-19T09:00:00Z',
        appliedAt: '2026-01-21T09:15:00Z',
        updatedAt: '2026-01-21T09:15:00Z',
        recruiter: {
            name: '田中 一郎',
            department: '採用担当',
            email: 'tanaka@rework-tokyo.example.com',
            phoneNumber: '03-1234-5678'
        }
    },
    // 佐々木健太 (RKC-2026-0063) - 2社からスカウト
    {
        id: 'sc-003',
        candidateId: 'RKC-2026-0063',
        companyId: 'comp-002',
        companyName: '就労移行支援 オリーブ',
        status: 'hired',
        sentAt: '2025-12-10T09:00:00Z',
        viewedAt: '2025-12-10T12:00:00Z',
        appliedAt: '2025-12-11T10:00:00Z',
        updatedAt: '2026-01-15T11:00:00Z',
        recruiter: {
            name: '佐藤 花子',
            department: '支援課',
            email: 'sato@olive-work.example.com',
            phoneNumber: '03-8765-4321'
        }
    },
    {
        id: 'sc-007',
        candidateId: 'RKC-2026-0063',
        companyId: 'comp-005',
        companyName: '障害者就労センター 横浜',
        status: 'declined',
        sentAt: '2025-11-20T10:00:00Z',
        viewedAt: '2025-11-20T14:00:00Z',
        updatedAt: '2025-12-05T15:00:00Z',
        recruiter: {
            name: '高橋 健二',
            email: 'takahashi@yokohama-center.example.com'
        }
    },
    // 高橋大輔 (RKC-2026-0082)
    {
        id: 'sc-004',
        candidateId: 'RKC-2026-0082',
        companyId: 'comp-003',
        companyName: 'IT特化A型事業所 テックベース',
        status: 'in_progress',
        sentAt: '2026-01-22T11:00:00Z',
        viewedAt: '2026-01-22T18:00:00Z',
        appliedAt: '2026-01-23T09:00:00Z',
        updatedAt: '2026-01-25T16:00:00Z',
        recruiter: {
            name: '伊藤 実',
            department: '人事部',
            phoneNumber: '03-1111-2222'
        }
    }
]


export const getScoutsByCandidateId = (candidateId: string): Scout[] => {
    return scouts.filter(s => s.candidateId === candidateId)
}

export const getScoutCountByStatus = (candidateId: string) => {
    const candidateScouts = getScoutsByCandidateId(candidateId)
    return {
        total: candidateScouts.length,
        unread: candidateScouts.filter(s => s.status === 'scout_sent').length,
        viewed: candidateScouts.filter(s => s.status === 'viewed').length,
        applied: candidateScouts.filter(s => s.status === 'applied').length,
        inProgress: candidateScouts.filter(s => s.status === 'in_progress').length,
        hired: candidateScouts.some(s => s.status === 'hired')
    }
}

export const getStatusLabel = (status: ScoutStatus): string => {
    switch (status) {
        case 'scout_sent': return '未閲覧'
        case 'viewed': return '閲覧済'
        case 'applied': return '応募'
        case 'declined': return '辞退'
        case 'in_progress': return '選考中'
        case 'hired': return '採用'
        case 'rejected': return '不採用'
        default: return status
    }
}

export const getStatusColor = (status: ScoutStatus): string => {
    switch (status) {
        case 'scout_sent': return 'text-blue-600 bg-blue-50 border-blue-200'
        case 'viewed': return 'text-purple-600 bg-purple-50 border-purple-200'
        case 'applied': return 'text-teal-600 bg-teal-50 border-teal-200'
        case 'declined': return 'text-slate-500 bg-slate-100 border-slate-200'
        case 'in_progress': return 'text-amber-600 bg-amber-50 border-amber-200'
        case 'hired': return 'text-white bg-emerald-600 border-emerald-600'
        case 'rejected': return 'text-rose-600 bg-rose-50 border-rose-200'
        default: return 'text-slate-600 bg-slate-50 border-slate-200'
    }
}

// 候補者一覧に表示するステータス
export type DisplayStatus = 'no_scout' | ScoutStatus

export const getCandidateDisplayStatus = (candidateId: string): DisplayStatus => {
    const candidateScouts = getScoutsByCandidateId(candidateId)
    if (candidateScouts.length === 0) return 'no_scout'

    // Priority: Hired > In Progress > Applied > Viewed > Scout Sent > Declined > Rejected
    if (candidateScouts.some(s => s.status === 'hired')) return 'hired'
    if (candidateScouts.some(s => s.status === 'in_progress')) return 'in_progress'
    if (candidateScouts.some(s => s.status === 'applied')) return 'applied'
    if (candidateScouts.some(s => s.status === 'viewed')) return 'viewed'
    if (candidateScouts.some(s => s.status === 'scout_sent')) return 'scout_sent'
    if (candidateScouts.some(s => s.status === 'declined')) return 'declined'

    return 'rejected'
}

export const getDisplayStatusLabel = (status: DisplayStatus): string => {
    if (status === 'no_scout') return 'スカウト未受信'
    return getStatusLabel(status)
}

export const getDisplayStatusBadgeVariant = (status: DisplayStatus): string => {
    if (status === 'no_scout') return 'text-slate-400 font-normal bg-slate-50 border-slate-200'
    return getStatusColor(status as ScoutStatus)
}

// 応募可能なステータスか判定
export const canApply = (status: ScoutStatus): boolean => {
    return status === 'viewed'
}

// 辞退可能なステータスか判定
export const canDecline = (status: ScoutStatus): boolean => {
    return status === 'viewed' || status === 'applied'
}
