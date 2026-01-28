// Rakucoからインポートするためのモックデータ

export interface RakucoFacility {
    id: string
    name: string
    type: string // 就労継続支援A型、B型など
    address: string
}

export interface RakucoUser {
    id: string
    facilityId: string
    lastName: string
    firstName: string
    lastNameKana: string
    firstNameKana: string
    age: number
    gender: '男性' | '女性' | 'その他'
    disabilityType: '精神障害' | '発達障害' | '身体障害' | '知的障害'
    disabilityGrade: string
    diagnosis: string
    attendanceRate: number
    avgWorkHours?: number
    skills: string[]
    strengths: string[]
    weaknesses: string[]
    desiredJobs: string[]
    accommodations: string[]
    startDate: string // Rakucoでの利用開始日
}

// モック事業所データ
export const rakucoFacilities: RakucoFacility[] = [
    {
        id: 'fac-001',
        name: 'ワークサポートはなえみ 本店',
        type: '就労継続支援A型',
        address: '東京都渋谷区神南1-2-3'
    },
    {
        id: 'fac-002',
        name: 'ワークサポートはなえみ 渋谷支店',
        type: '就労継続支援B型',
        address: '東京都渋谷区道玄坂2-5-6'
    },
    {
        id: 'fac-003',
        name: 'ワークサポートはなえみ 新宿支店',
        type: '就労移行支援',
        address: '東京都新宿区西新宿3-4-5'
    }
]

// モック利用者データ
export const rakucoUsers: RakucoUser[] = [
    // 本店の利用者
    {
        id: 'ru-001',
        facilityId: 'fac-001',
        lastName: '佐藤',
        firstName: '健太',
        lastNameKana: 'さとう',
        firstNameKana: 'けんた',
        age: 28,
        gender: '男性',
        disabilityType: '精神障害',
        disabilityGrade: '精神障害者保健福祉手帳2級',
        diagnosis: '双極性障害',
        attendanceRate: 92,
        avgWorkHours: 5.5,
        skills: ['Excel', 'Word', 'データ入力'],
        strengths: ['正確な作業が得意', '時間管理ができる'],
        weaknesses: ['急な予定変更が苦手'],
        desiredJobs: ['事務', 'データ入力', 'PC作業'],
        accommodations: ['静かな環境', '定期的な休憩'],
        startDate: '2023-04-01'
    },
    {
        id: 'ru-002',
        facilityId: 'fac-001',
        lastName: '鈴木',
        firstName: '美咲',
        lastNameKana: 'すずき',
        firstNameKana: 'みさき',
        age: 24,
        gender: '女性',
        disabilityType: '発達障害',
        disabilityGrade: '精神障害者保健福祉手帳3級',
        diagnosis: 'ASD（自閉スペクトラム症）',
        attendanceRate: 95,
        avgWorkHours: 6,
        skills: ['イラスト作成', 'Photoshop', 'Illustrator'],
        strengths: ['デザインセンスがある', '集中力が高い'],
        weaknesses: ['マルチタスクが苦手', '曖昧な指示だと困る'],
        desiredJobs: ['デザイン', 'イラスト', '軽作業'],
        accommodations: ['視覚的な指示書', '一つずつ作業'],
        startDate: '2023-06-15'
    },
    {
        id: 'ru-003',
        facilityId: 'fac-001',
        lastName: '田中',
        firstName: '翔太',
        lastNameKana: 'たなか',
        firstNameKana: 'しょうた',
        age: 32,
        gender: '男性',
        disabilityType: '身体障害',
        disabilityGrade: '身体障害者手帳4級（下肢機能障害）',
        diagnosis: '下肢機能障害',
        attendanceRate: 98,
        avgWorkHours: 7,
        skills: ['プログラミング', 'Python', 'JavaScript'],
        strengths: ['論理的思考力', 'IT知識が豊富'],
        weaknesses: ['長時間の立ち仕事は難しい'],
        desiredJobs: ['IT関連', 'プログラマー', 'システム開発'],
        accommodations: ['車椅子対応', 'デスクワーク中心'],
        startDate: '2022-10-01'
    },
    {
        id: 'ru-004',
        facilityId: 'fac-001',
        lastName: '高橋',
        firstName: '愛',
        lastNameKana: 'たかはし',
        firstNameKana: 'あい',
        age: 26,
        gender: '女性',
        disabilityType: '精神障害',
        disabilityGrade: '精神障害者保健福祉手帳2級',
        diagnosis: 'うつ病',
        attendanceRate: 85,
        avgWorkHours: 4,
        skills: ['接客', '電話対応', 'Word'],
        strengths: ['人当たりが良い', '丁寧な対応'],
        weaknesses: ['疲れやすい', 'ストレスに弱い'],
        desiredJobs: ['事務', '受付', '軽作業'],
        accommodations: ['短時間勤務', '負荷の少ない業務'],
        startDate: '2024-01-10'
    },
    // 渋谷支店の利用者
    {
        id: 'ru-005',
        facilityId: 'fac-002',
        lastName: '伊藤',
        firstName: '大輔',
        lastNameKana: 'いとう',
        firstNameKana: 'だいすけ',
        age: 35,
        gender: '男性',
        disabilityType: '知的障害',
        disabilityGrade: '療育手帳B2',
        diagnosis: '軽度知的障害',
        attendanceRate: 90,
        avgWorkHours: 5,
        skills: ['清掃', '軽作業', '梱包'],
        strengths: ['真面目', 'ルーティンワークが得意'],
        weaknesses: ['計算が苦手', '複雑な指示は難しい'],
        desiredJobs: ['清掃', '軽作業', '梱包'],
        accommodations: ['簡単な指示', '繰り返しの説明'],
        startDate: '2022-05-01'
    },
    {
        id: 'ru-006',
        facilityId: 'fac-002',
        lastName: '渡辺',
        firstName: 'さくら',
        lastNameKana: 'わたなべ',
        firstNameKana: 'さくら',
        age: 22,
        gender: '女性',
        disabilityType: '発達障害',
        disabilityGrade: '精神障害者保健福祉手帳3級',
        diagnosis: 'ADHD（注意欠如多動症）',
        attendanceRate: 88,
        avgWorkHours: 5,
        skills: ['SNS運用', '動画編集', 'ライティング'],
        strengths: ['アイデア豊富', '行動力がある'],
        weaknesses: ['注意散漫になりやすい', '締め切り管理'],
        desiredJobs: ['クリエイティブ', 'マーケティング', '動画編集'],
        accommodations: ['こまめな声かけ', 'タスクの細分化'],
        startDate: '2023-09-01'
    },
    {
        id: 'ru-007',
        facilityId: 'fac-002',
        lastName: '山本',
        firstName: '和也',
        lastNameKana: 'やまもと',
        firstNameKana: 'かずや',
        age: 40,
        gender: '男性',
        disabilityType: '精神障害',
        disabilityGrade: '精神障害者保健福祉手帳2級',
        diagnosis: '統合失調症',
        attendanceRate: 82,
        avgWorkHours: 4,
        skills: ['経理', '簿記', 'Excel'],
        strengths: ['経験豊富', '数字に強い'],
        weaknesses: ['人混みが苦手', '体調に波がある'],
        desiredJobs: ['経理', '事務', 'データ入力'],
        accommodations: ['静かな環境', '体調に合わせた勤務'],
        startDate: '2021-08-01'
    },
    // 新宿支店の利用者
    {
        id: 'ru-008',
        facilityId: 'fac-003',
        lastName: '中村',
        firstName: '優子',
        lastNameKana: 'なかむら',
        firstNameKana: 'ゆうこ',
        age: 29,
        gender: '女性',
        disabilityType: '身体障害',
        disabilityGrade: '身体障害者手帳3級（聴覚障害）',
        diagnosis: '難聴',
        attendanceRate: 96,
        avgWorkHours: 6,
        skills: ['手話', 'Excel', 'PowerPoint'],
        strengths: ['視覚的な情報処理が得意', '読唇ができる'],
        weaknesses: ['電話対応は難しい'],
        desiredJobs: ['事務', 'PC作業', 'デザイン'],
        accommodations: ['筆談可能な環境', '視覚的な合図'],
        startDate: '2023-02-01'
    },
    {
        id: 'ru-009',
        facilityId: 'fac-003',
        lastName: '小林',
        firstName: '拓海',
        lastNameKana: 'こばやし',
        firstNameKana: 'たくみ',
        age: 27,
        gender: '男性',
        disabilityType: '精神障害',
        disabilityGrade: '精神障害者保健福祉手帳3級',
        diagnosis: '社会不安障害',
        attendanceRate: 87,
        avgWorkHours: 5,
        skills: ['ライティング', 'リサーチ', 'Word'],
        strengths: ['文章力がある', '調査が得意'],
        weaknesses: ['対面のコミュニケーションが苦手'],
        desiredJobs: ['ライター', '編集', '在宅ワーク'],
        accommodations: ['リモートワーク可', 'チャット中心のやりとり'],
        startDate: '2023-11-01'
    },
    {
        id: 'ru-010',
        facilityId: 'fac-003',
        lastName: '加藤',
        firstName: '真由',
        lastNameKana: 'かとう',
        firstNameKana: 'まゆ',
        age: 31,
        gender: '女性',
        disabilityType: '発達障害',
        disabilityGrade: '精神障害者保健福祉手帳2級',
        diagnosis: 'ASD・ADHD併存',
        attendanceRate: 80,
        avgWorkHours: 4.5,
        skills: ['英語', '翻訳', 'TOEIC800'],
        strengths: ['語学力が高い', '専門知識がある'],
        weaknesses: ['感覚過敏がある', '環境の変化に弱い'],
        desiredJobs: ['翻訳', '英語関連', 'ライティング'],
        accommodations: ['イヤーマフ着用可', '静かな環境'],
        startDate: '2022-12-01'
    }
]

// 事業所IDでフィルタリング
export const getUsersByFacility = (facilityId: string) => {
    return rakucoUsers.filter(user => user.facilityId === facilityId)
}

// 事業所名を取得
export const getFacilityName = (facilityId: string) => {
    return rakucoFacilities.find(f => f.id === facilityId)?.name || '不明'
}
