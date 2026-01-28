// 採用担当者側のスカウト管理用データ
// 注意: ステータス変更は事業所側のみ可能（採用担当者は閲覧のみ）

// スカウトステータス
export type ScoutStatus =
    | 'scout_sent'      // スカウト送信済
    | 'viewed'          // 閲覧済
    | 'applied'         // 応募
    | 'declined'        // 辞退
    | 'in_progress'     // 選考中
    | 'hired'           // 採用
    | 'rejected'        // 不採用

export interface Scout {
    id: string
    candidateId: string
    status: ScoutStatus
    message: string
    sentAt: string
    viewedAt?: string
    appliedAt?: string
    updatedAt: string
}

// モックデータ
export const scouts: Scout[] = [
    {
        id: 'sc-001',
        candidateId: 'RKC-2026-0042',
        status: 'viewed',
        message: 'はじめまして。プロフィールを拝見し、ぜひ一度お話しできればと思いスカウトをお送りしました。',
        sentAt: '2026-01-20T10:00:00Z',
        viewedAt: '2026-01-20T12:30:00Z',
        updatedAt: '2026-01-20T12:30:00Z'
    },
    {
        id: 'sc-005',
        candidateId: 'RKC-2026-0042',
        status: 'in_progress',
        message: 'データ入力のスキルを活かせるお仕事があります。ぜひ見学にいらしてください。',
        sentAt: '2026-01-18T09:00:00Z',
        viewedAt: '2026-01-18T14:00:00Z',
        appliedAt: '2026-01-19T10:00:00Z',
        updatedAt: '2026-01-22T14:00:00Z'
    },
    {
        id: 'sc-002',
        candidateId: 'RKC-2026-0058',
        status: 'applied',
        message: '経理補助の経験を活かせるポジションがあります。',
        sentAt: '2026-01-18T14:30:00Z',
        viewedAt: '2026-01-19T09:00:00Z',
        appliedAt: '2026-01-21T09:15:00Z',
        updatedAt: '2026-01-21T09:15:00Z'
    },
    {
        id: 'sc-003',
        candidateId: 'RKC-2026-0063',
        status: 'hired',
        message: 'フォークリフトの経験を活かしていただける倉庫作業のお仕事です。',
        sentAt: '2025-12-10T09:00:00Z',
        viewedAt: '2025-12-10T15:00:00Z',
        appliedAt: '2025-12-12T10:00:00Z',
        updatedAt: '2026-01-15T11:00:00Z'
    },
    {
        id: 'sc-004',
        candidateId: 'RKC-2026-0082',
        status: 'in_progress',
        message: 'Web制作のスキルを活かせる在宅ワークのお仕事があります。',
        sentAt: '2026-01-22T11:00:00Z',
        viewedAt: '2026-01-22T18:00:00Z',
        appliedAt: '2026-01-23T09:00:00Z',
        updatedAt: '2026-01-25T16:00:00Z'
    },
    {
        id: 'sc-006',
        candidateId: 'RKC-2026-0104',
        status: 'scout_sent',
        message: 'ITエンジニアとしてご活躍いただけるポジションがあります。',
        sentAt: '2026-01-25T10:00:00Z',
        updatedAt: '2026-01-25T10:00:00Z'
    },
    {
        id: 'sc-007',
        candidateId: 'RKC-2026-0107',
        status: 'rejected',
        message: 'ドライバーとしてのご経験を活かせるお仕事です。',
        sentAt: '2026-01-15T09:00:00Z',
        viewedAt: '2026-01-15T14:00:00Z',
        appliedAt: '2026-01-16T10:00:00Z',
        updatedAt: '2026-01-20T10:00:00Z'
    },
    {
        id: 'sc-008',
        candidateId: 'RKC-2026-0108',
        status: 'declined',
        message: '事務職のご経験を活かせるお仕事があります。',
        sentAt: '2026-01-24T11:00:00Z',
        viewedAt: '2026-01-24T16:00:00Z',
        updatedAt: '2026-01-25T09:00:00Z'
    }
]

export const getStatusLabel = (status: ScoutStatus): string => {
    switch (status) {
        case 'scout_sent': return 'スカウト送信済'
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

type StatusFilterOption = ScoutStatus | 'all'

export const statusFilterOptions: { value: StatusFilterOption; label: string; colorClass: string }[] = [
    { value: 'all', label: '全て', colorClass: 'bg-slate-600' },
    { value: 'scout_sent', label: 'スカウト送信済', colorClass: 'bg-blue-500' },
    { value: 'viewed', label: '閲覧済', colorClass: 'bg-purple-500' },
    { value: 'applied', label: '応募', colorClass: 'bg-teal-500' },
    { value: 'in_progress', label: '選考中', colorClass: 'bg-amber-500' },
    { value: 'hired', label: '採用', colorClass: 'bg-emerald-500' },
    { value: 'declined', label: '辞退', colorClass: 'bg-slate-400' },
    { value: 'rejected', label: '不採用', colorClass: 'bg-rose-400' },
]
