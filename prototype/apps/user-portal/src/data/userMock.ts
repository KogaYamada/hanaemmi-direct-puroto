// 利用者（求職者）のモックデータ
export interface User {
    id: string
    name: string
    email: string
    facilityId: string
    facilityName: string
    consentStatus: 'pending' | 'agreed' | 'revoked'
    consentDate?: string
}

export const currentUser: User = {
    id: 'RKC-2026-0042',
    name: '山田 太郎',
    email: 'yamada@example.com',
    facilityId: 'fac-001',
    facilityName: '就労継続支援B型 ワークサポート渋谷',
    consentStatus: 'agreed',
    consentDate: '2026-01-15'
}

// 利用者向けスカウトデータ
export interface UserScout {
    id: string
    companyId: string
    companyName: string
    companyIndustry: string
    companySize: string
    companyLocation: string
    jobTitle: string
    jobDescription: string
    salary: string
    workHours: string
    status: 'scout_sent' | 'viewed' | 'interested' | 'applied' | 'in_progress' | 'hired' | 'rejected' | 'declined'
    message: string
    sentAt: string
    viewedAt?: string
    interestedAt?: string
    appliedAt?: string
    hasUnreadMessages: boolean
}

export const userScouts: UserScout[] = [
    {
        id: 'sc-001',
        companyId: 'comp-001',
        companyName: '株式会社ABC',
        companyIndustry: 'IT・通信',
        companySize: '従業員数: 500名',
        companyLocation: '東京都渋谷区',
        jobTitle: 'データ入力スタッフ',
        jobDescription: 'Excelを使用したデータ入力業務。マニュアル完備で未経験の方も安心です。',
        salary: '時給1,200円〜1,400円',
        workHours: '10:00〜16:00（週3〜5日）',
        status: 'scout_sent',
        message: 'はじめまして、株式会社ABCの採用担当です。\n\nあなたのプロフィールを拝見し、当社のデータ入力業務にぴったりだと感じました。\n\nExcelの基本操作ができれば問題ありません。静かな環境で、ご自身のペースでお仕事していただけます。\n\nぜひ一度、お話しさせていただければ幸いです。',
        sentAt: '2026-01-27T10:00:00Z',
        hasUnreadMessages: false
    },
    {
        id: 'sc-002',
        companyId: 'comp-002',
        companyName: '株式会社オリーブ',
        companyIndustry: 'サービス業',
        companySize: '従業員数: 120名',
        companyLocation: '東京都新宿区',
        jobTitle: '軽作業スタッフ',
        jobDescription: '商品の検品・梱包作業。チームで協力して行う軽作業です。',
        salary: '時給1,100円〜1,300円',
        workHours: '9:00〜15:00（週4日）',
        status: 'in_progress',
        message: 'こんにちは。株式会社オリーブの人事部です。\n\n軽作業のお仕事に興味はありませんか？\n\n当社は障害者雇用に力を入れており、就労支援員との連携も密に行っています。\n\n見学も随時受け付けておりますので、お気軽にご連絡ください。',
        sentAt: '2026-01-20T14:00:00Z',
        viewedAt: '2026-01-20T16:00:00Z',
        interestedAt: '2026-01-21T10:00:00Z',
        appliedAt: '2026-01-22T11:00:00Z',
        hasUnreadMessages: true
    },
    {
        id: 'sc-003',
        companyId: 'comp-003',
        companyName: 'XYZ特例子会社',
        companyIndustry: '製造業',
        companySize: '従業員数: 80名',
        companyLocation: '東京都品川区',
        jobTitle: '事務アシスタント',
        jobDescription: '電話対応なし。書類整理やファイリングが中心のお仕事です。',
        salary: '月給160,000円〜180,000円',
        workHours: '9:30〜16:30（週5日）',
        status: 'viewed',
        message: '当社は特例子会社として、一人ひとりに合わせた配慮を大切にしています。\n\n事務作業が得意な方を募集しています。\n\n通院への配慮も可能ですので、お気軽にご相談ください。',
        sentAt: '2026-01-25T11:00:00Z',
        viewedAt: '2026-01-26T09:00:00Z',
        hasUnreadMessages: false
    },
    {
        id: 'sc-004',
        companyId: 'comp-004',
        companyName: '株式会社サンライト',
        companyIndustry: '小売業',
        companySize: '従業員数: 200名',
        companyLocation: '東京都世田谷区',
        jobTitle: '在庫管理スタッフ',
        jobDescription: '倉庫内での在庫チェック・管理業務。PCでのデータ入力もあります。',
        salary: '時給1,150円〜1,350円',
        workHours: '10:00〜17:00（週3〜4日）',
        status: 'interested',
        message: '当社の在庫管理部門でスタッフを募集しています。\n\nコツコツとした作業が得意な方にぴったりのお仕事です。\n\n休憩スペースも完備しており、リラックスして働けます。',
        sentAt: '2026-01-24T09:00:00Z',
        viewedAt: '2026-01-24T15:00:00Z',
        interestedAt: '2026-01-25T10:00:00Z',
        hasUnreadMessages: false
    },
    {
        id: 'sc-005',
        companyId: 'comp-005',
        companyName: '株式会社グリーン',
        companyIndustry: '物流',
        companySize: '従業員数: 150名',
        companyLocation: '神奈川県横浜市',
        jobTitle: 'ピッキングスタッフ',
        jobDescription: '倉庫内での商品ピッキング作業。',
        salary: '時給1,100円',
        workHours: '9:00〜14:00（週3日）',
        status: 'hired',
        message: 'ピッキングのお仕事です。ご興味があればご連絡ください。',
        sentAt: '2025-11-10T10:00:00Z',
        viewedAt: '2025-11-10T14:00:00Z',
        interestedAt: '2025-11-11T10:00:00Z',
        appliedAt: '2025-11-12T10:00:00Z',
        hasUnreadMessages: false
    }
]

// スカウトステータスのラベルと色
export const getScoutStatusLabel = (status: UserScout['status']): string => {
    const labels: Record<UserScout['status'], string> = {
        scout_sent: '新着',
        viewed: '閲覧済み',
        interested: '興味あり表明済み',
        applied: '応募済み',
        in_progress: '選考中',
        hired: '採用',
        rejected: '不採用',
        declined: '辞退'
    }
    return labels[status]
}

export const getScoutStatusColor = (status: UserScout['status']): string => {
    const colors: Record<UserScout['status'], string> = {
        scout_sent: 'bg-blue-500 text-white',
        viewed: 'bg-slate-100 text-slate-700',
        interested: 'bg-amber-100 text-amber-700',
        applied: 'bg-purple-100 text-purple-700',
        in_progress: 'bg-indigo-100 text-indigo-700',
        hired: 'bg-emerald-100 text-emerald-700',
        rejected: 'bg-red-100 text-red-700',
        declined: 'bg-slate-200 text-slate-500'
    }
    return colors[status]
}
