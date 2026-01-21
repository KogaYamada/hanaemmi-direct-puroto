export interface Candidate {
    id: string
    firstName: string
    lastName: string
    firstNameKana: string
    lastNameKana: string
    age: number
    gender: '男性' | '女性' | 'その他'
    prefecture: string
    city: string
    disabilityType: string
    disabilityDetail: string
    disabilityGrade: string
    certifications: string[]
    desiredJobs: string[]
    desiredHours: string
    desiredWage: string
    commute: string
    attendanceRate: number
    avgWorkHours?: number
    skills?: { name: string; category: string; months: number; level: number }[]
    strengths: string[]
    weaknesses: string[]
    challenges: string[]
    accommodations: string[]
    careerHistory: { period: string; content: string; note?: string; isCurrent?: boolean }[]
    disabilityInfo: { diagnosis: string; onset: string; currentState: string }
    hospitalVisit: { frequency: string; medication: string }
    motivation: string
    staffComment: string
    staffName: string
    staffTitle: string
    facilityName: string
    aptitude: { field: string; rating: '◎' | '○' | '△'; comment: string }[]
    troubleGuide: { situation: string; response: string }[]
    monthlyWorkHours: { month: string; hours: number }[]
    createdAt: string
}

export const candidates: Candidate[] = [
    {
        id: 'RKC-2026-0042',
        firstName: '太郎',
        lastName: '山田',
        firstNameKana: 'たろう',
        lastNameKana: 'やまだ',
        age: 28,
        gender: '男性',
        prefecture: '大阪府',
        city: '大阪市○○区',
        disabilityType: '精神障害',
        disabilityDetail: 'うつ病',
        disabilityGrade: '精神障害者保健福祉手帳 3級',
        certifications: ['普通自動車免許（AT限定）', 'MOS Excel スペシャリスト', '日商簿記3級'],
        desiredJobs: ['データ入力', '軽作業', '事務補助'],
        desiredHours: '週20〜30時間（1日4〜6時間程度）',
        desiredWage: '時給1,100円〜',
        commute: '公共交通機関で60分以内',
        attendanceRate: 94.2,
        avgWorkHours: 5.2,
        skills: [
            { name: 'データ入力（Excel）', category: 'PC作業', months: 18, level: 5 },
            { name: '書類封入・発送', category: '軽作業', months: 12, level: 4 },
            { name: '検品・仕分け', category: '軽作業', months: 6, level: 3 },
            { name: '清掃', category: '施設管理', months: 18, level: 4 },
        ],
        strengths: [
            '決められた手順に従った正確な作業',
            '黙々と集中して取り組む反復作業',
            '報告・連絡・相談の基本的なコミュニケーション',
        ],
        weaknesses: [
            '複数タスクの同時進行（マルチタスク）',
            '急な予定変更への対応',
            '大人数での会議やディスカッション',
        ],
        challenges: ['疲労のセルフモニタリング（無理をしがち）', '困ったときに助けを求めるタイミング'],
        accommodations: [
            '急な予定変更は事前に伝えていただけると助かります',
            '疲労が溜まりやすいため、こまめな休憩が必要です',
            '静かな環境での作業が望ましいです',
        ],
        careerHistory: [
            { period: '2020年4月〜2022年3月', content: '株式会社○○（一般事務）', note: '体調不良により退職' },
            { period: '2022年6月〜2023年5月', content: '療養期間' },
            { period: '2023年6月〜現在', content: '就労継続支援A型事業所「ワークサポート大阪」', isCurrent: true },
        ],
        disabilityInfo: {
            diagnosis: 'うつ病（寛解傾向）',
            onset: '2021年頃',
            currentState: '服薬により安定。日常生活に支障なし。',
        },
        hospitalVisit: {
            frequency: '月1回の定期通院（土曜日対応可能なクリニック）',
            medication: '抗うつ薬を朝1回',
        },
        motivation:
            '事業所での2年間の訓練を通じて、体調管理と作業スキルの両方が安定してきました。特にデータ入力作業では正確性を評価いただいており、この経験を活かして一般企業で働きたいと考えています。将来的には週30時間以上の勤務を目指しています。',
        staffComment:
            '山田さんは入所当初は週3日・3時間程度の利用からスタートしましたが、現在は週5日・5時間以上の安定した通所ができるようになりました。特にデータ入力作業においては、ミスが非常に少なく、他の利用者さんのお手本になっています。\n\nコミュニケーション面でも、最初は自分から話しかけることが苦手でしたが、今では困ったことがあれば自分から職員に相談できるようになりました。真面目で責任感が強く、与えられた仕事は最後までやり遂げる姿勢があります。\n\n配慮事項を適切に設定いただければ、企業様にとって貴重な戦力になると確信しています。',
        staffName: '佐藤 花子',
        staffTitle: 'サービス管理責任者',
        facilityName: '就労継続支援A型事業所「ワークサポート大阪」',
        aptitude: [
            { field: '事務・PC作業', rating: '◎', comment: 'Excel操作に習熟。入力速度・正確性ともに高い' },
            { field: '軽作業', rating: '○', comment: '検品・梱包など定型作業に向いている' },
            { field: '製造・加工', rating: '△', comment: '立ち仕事が長時間続くと疲労が出やすい' },
            { field: '対人サービス', rating: '△', comment: '1対1の対応は可能だが、接客業務は負担大' },
        ],
        troubleGuide: [
            { situation: '疲労が見える時', response: '「少し休憩しましょうか」と声をかける。本人は無理しがちなので、周囲からの提案が有効' },
            { situation: 'ミスをした時', response: '責めずに「次はこうしましょう」と具体的な改善策を伝える' },
            { situation: 'パニック時', response: '静かな場所に移動させ、5〜10分程度落ち着く時間を確保' },
            { situation: '体調不良の訴え', response: '無理をさせず、早退または休憩を促す。事業所への連絡も可' },
        ],
        monthlyWorkHours: [
            { month: '2025年7月', hours: 85 },
            { month: '2025年8月', hours: 92 },
            { month: '2025年9月', hours: 98 },
            { month: '2025年10月', hours: 96 },
            { month: '2025年11月', hours: 102 },
            { month: '2025年12月', hours: 95 },
        ],
        createdAt: '2026年1月19日',
    },
    {
        id: 'RKC-2026-0058',
        firstName: '美咲',
        lastName: '鈴木',
        firstNameKana: 'みさき',
        lastNameKana: 'すずき',
        age: 24,
        gender: '女性',
        prefecture: '兵庫県',
        city: '神戸市中央区',
        disabilityType: '発達障害',
        disabilityDetail: 'ASD（自閉スペクトラム症）',
        disabilityGrade: '精神障害者保健福祉手帳 2級',
        certifications: ['ITパスポート', '秘書検定2級'],
        desiredJobs: ['データ入力', '書類整理', '経理補助'],
        desiredHours: '週30時間（1日6時間程度）',
        desiredWage: '時給1,200円〜',
        commute: '公共交通機関で45分以内',
        attendanceRate: 98.5,
        avgWorkHours: 5.8,
        skills: [
            { name: 'データ入力（Excel）', category: 'PC作業', months: 24, level: 5 },
            { name: '経理補助', category: '事務', months: 12, level: 4 },
            { name: '在庫管理', category: '軽作業', months: 8, level: 4 },
        ],
        strengths: [
            '数字を扱う作業の正確性が非常に高い',
            'ルーティンワークを正確にこなす',
            '細かい作業への集中力',
        ],
        weaknesses: [
            '曖昧な指示の理解',
            '急な予定変更',
            '雑談などの社交的なコミュニケーション',
        ],
        challenges: ['指示が曖昧な時に確認するタイミング'],
        accommodations: [
            '指示は具体的・明確にお願いします',
            '予定変更は早めにお知らせください',
            'イヤーマフの使用を許可いただけると助かります',
        ],
        careerHistory: [
            { period: '2021年4月〜2022年8月', content: '株式会社△△（経理事務）', note: '職場環境の変化により退職' },
            { period: '2022年10月〜現在', content: '就労継続支援A型事業所「キャリアサポート神戸」', isCurrent: true },
        ],
        disabilityInfo: {
            diagnosis: 'ASD（自閉スペクトラム症）',
            onset: '幼少期より',
            currentState: '特性を理解した環境では高いパフォーマンスを発揮。',
        },
        hospitalVisit: {
            frequency: '3ヶ月に1回の定期通院',
            medication: 'なし',
        },
        motivation:
            '数字を扱う作業が得意で、経理補助の経験を活かして再び一般企業で働きたいと考えています。ルーティンワークであれば高い精度で作業できます。特性への配慮をいただければ、長く安定して働けると考えています。',
        staffComment:
            '鈴木さんは数字への強みが際立っており、経理補助作業では他の利用者の2倍のスピードで正確に作業をこなします。指示さえ明確であれば、非常に高いパフォーマンスを発揮されます。\n\n環境調整により安定して通所できており、出勤率は98%以上を維持しています。企業様にとって即戦力となる人材です。',
        staffName: '田中 健一',
        staffTitle: 'サービス管理責任者',
        facilityName: '就労継続支援A型事業所「キャリアサポート神戸」',
        aptitude: [
            { field: '事務・PC作業', rating: '◎', comment: '経理・データ入力で即戦力レベル' },
            { field: '軽作業', rating: '○', comment: '在庫管理など数値管理を含む作業に向いている' },
            { field: '製造・加工', rating: '○', comment: 'ルーティン作業であれば高精度' },
            { field: '対人サービス', rating: '△', comment: 'バックオフィス業務が望ましい' },
        ],
        troubleGuide: [
            { situation: '指示が伝わっていない時', response: '「○○を△△までに完了してください」のように具体的に伝え直す' },
            { situation: '予定変更時', response: '可能な限り早めに伝え、理由も説明すると安心される' },
            { situation: '集中が途切れた時', response: '5分程度の休憩を提案' },
        ],
        monthlyWorkHours: [
            { month: '2025年7月', hours: 105 },
            { month: '2025年8月', hours: 108 },
            { month: '2025年9月', hours: 110 },
            { month: '2025年10月', hours: 106 },
            { month: '2025年11月', hours: 112 },
            { month: '2025年12月', hours: 108 },
        ],
        createdAt: '2026年1月15日',
    },
    {
        id: 'RKC-2026-0063',
        firstName: '健太',
        lastName: '佐々木',
        firstNameKana: 'けんた',
        lastNameKana: 'ささき',
        age: 35,
        gender: '男性',
        prefecture: '大阪府',
        city: '堺市北区',
        disabilityType: '身体障害',
        disabilityDetail: '下肢機能障害',
        disabilityGrade: '身体障害者手帳 4級',
        certifications: ['普通自動車免許', 'フォークリフト運転技能講習修了', '危険物取扱者乙種4類'],
        desiredJobs: ['倉庫内軽作業', '検品', '事務補助'],
        desiredHours: '週35〜40時間（フルタイム可）',
        desiredWage: '時給1,300円〜',
        commute: '自家用車で30分以内（駐車場必須）',
        attendanceRate: 99.1,
        avgWorkHours: 7.5,
        skills: [
            { name: 'フォークリフト操作', category: '物流', months: 60, level: 5 },
            { name: '在庫管理', category: '物流', months: 48, level: 5 },
            { name: 'PC基本操作', category: 'PC作業', months: 36, level: 3 },
        ],
        strengths: [
            '長年の物流経験による高い作業効率',
            '責任感が強く、安全管理への意識が高い',
            '後輩への指導経験あり',
        ],
        weaknesses: [
            '長時間の立ち仕事',
            '階段の昇降',
        ],
        challenges: ['下肢への負担を考慮した休憩タイミングの調整'],
        accommodations: [
            '作業場所は1階またはエレベーター利用可能な場所',
            '適宜座って作業できる環境',
            '駐車場の確保',
        ],
        careerHistory: [
            { period: '2012年4月〜2023年6月', content: '株式会社□□物流（倉庫作業員→リーダー）', note: '下肢障害により退職' },
            { period: '2023年9月〜現在', content: '就労継続支援A型事業所「ワークステーション堺」', isCurrent: true },
        ],
        disabilityInfo: {
            diagnosis: '下肢機能障害（右足）',
            onset: '2023年（交通事故による）',
            currentState: '装具使用で歩行可能。座位作業、フォークリフト操作には問題なし。',
        },
        hospitalVisit: {
            frequency: '2ヶ月に1回の定期通院',
            medication: '痛み止めを必要時に服用',
        },
        motivation:
            '11年間物流業界で働いてきた経験を活かして、再び企業で働きたいと考えています。フォークリフトの資格と経験があり、座位作業や機械操作であれば障害の影響なく作業可能です。',
        staffComment:
            '佐々木さんは11年間の物流経験を持つベテランで、フォークリフト操作・在庫管理において即戦力です。事業所内でも他の利用者への声かけなどリーダーシップを発揮されています。\n\n下肢に配慮いただければ、フルタイム勤務も十分可能な方です。企業様にとって貴重な人材となることは間違いありません。',
        staffName: '山本 由美',
        staffTitle: 'サービス管理責任者',
        facilityName: '就労継続支援A型事業所「ワークステーション堺」',
        aptitude: [
            { field: '物流・倉庫', rating: '◎', comment: 'フォークリフト操作、在庫管理で即戦力' },
            { field: '事務・PC作業', rating: '○', comment: '基本操作は問題なし' },
            { field: '軽作業', rating: '○', comment: '座位作業であれば高いパフォーマンス' },
            { field: '製造・加工', rating: '△', comment: '長時間立ち仕事は困難' },
        ],
        troubleGuide: [
            { situation: '足に痛みが出た時', response: '無理をさせず休憩を促す。必要に応じて早退対応' },
            { situation: '階段を使う必要がある時', response: 'エレベーター利用や1階での作業に変更' },
        ],
        monthlyWorkHours: [
            { month: '2025年7月', hours: 140 },
            { month: '2025年8月', hours: 145 },
            { month: '2025年9月', hours: 142 },
            { month: '2025年10月', hours: 148 },
            { month: '2025年11月', hours: 150 },
            { month: '2025年12月', hours: 145 },
        ],
        createdAt: '2026年1月10日',
    },
]

// ひらがな→ローマ字変換マップ（頭文字用）
const hiraganaToRomaji: Record<string, string> = {
    'あ': 'A', 'い': 'I', 'う': 'U', 'え': 'E', 'お': 'O',
    'か': 'K', 'き': 'K', 'く': 'K', 'け': 'K', 'こ': 'K',
    'さ': 'S', 'し': 'S', 'す': 'S', 'せ': 'S', 'そ': 'S',
    'た': 'T', 'ち': 'T', 'つ': 'T', 'て': 'T', 'と': 'T',
    'な': 'N', 'に': 'N', 'ぬ': 'N', 'ね': 'N', 'の': 'N',
    'は': 'H', 'ひ': 'H', 'ふ': 'H', 'へ': 'H', 'ほ': 'H',
    'ま': 'M', 'み': 'M', 'む': 'M', 'め': 'M', 'も': 'M',
    'や': 'Y', 'ゆ': 'Y', 'よ': 'Y',
    'ら': 'R', 'り': 'R', 'る': 'R', 'れ': 'R', 'ろ': 'R',
    'わ': 'W', 'を': 'W', 'ん': 'N',
    'が': 'G', 'ぎ': 'G', 'ぐ': 'G', 'げ': 'G', 'ご': 'G',
    'ざ': 'Z', 'じ': 'J', 'ず': 'Z', 'ぜ': 'Z', 'ぞ': 'Z',
    'だ': 'D', 'ぢ': 'D', 'づ': 'D', 'で': 'D', 'ど': 'D',
    'ば': 'B', 'び': 'B', 'ぶ': 'B', 'べ': 'B', 'ぼ': 'B',
    'ぱ': 'P', 'ぴ': 'P', 'ぷ': 'P', 'ぺ': 'P', 'ぽ': 'P',
}

export function getAnonymousName(candidate: Candidate): string {
    const firstChar = candidate.lastNameKana.charAt(0)
    const initial = hiraganaToRomaji[firstChar] || firstChar.toUpperCase()
    return `${initial} さん`
}

export function getAnonymousInitial(candidate: Candidate): string {
    const firstChar = candidate.lastNameKana.charAt(0)
    return hiraganaToRomaji[firstChar] || firstChar.toUpperCase()
}

export function getAnonymousLocation(candidate: Candidate): string {
    return `${candidate.prefecture} ${candidate.city.replace(/区$/, '区付近')}`
}

export function anonymizeCompanyName(content: string): string {
    return content.replace(/株式会社[○△□A-Za-z]+/g, '株式会社○○○')
}

export function anonymizeStaffComment(comment: string, candidate: Candidate): string {
    // Replace candidate's full name with "この方" or similar
    let anonymized = comment
        .replace(new RegExp(candidate.lastName + 'さん', 'g'), 'この方')
        .replace(new RegExp(candidate.lastName, 'g'), 'ご本人')
    return anonymized
}
