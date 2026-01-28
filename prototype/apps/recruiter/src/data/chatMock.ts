// チャット機能のモックデータ

export interface Participant {
    type: 'company' | 'facility' | 'user'
    id: string
    name: string
}

export interface ChatRoom {
    id: string
    scoutId: string
    participants: Participant[]
    createdAt: string
    updatedAt: string
}

export interface ChatMessage {
    id: string
    roomId: string
    senderId: string
    senderType: 'company' | 'facility' | 'user'
    senderName: string
    content: string
    createdAt: string
    readBy: string[]
}

// チャットルームのモックデータ
export const chatRooms: ChatRoom[] = [
    {
        id: 'room-001',
        scoutId: 'sc-005', // in_progress状態のスカウト
        participants: [
            { type: 'company', id: 'comp-002', name: '就労移行支援 オリーブ' },
            { type: 'facility', id: 'fac-001', name: 'ひまわり福祉サービス' },
            { type: 'user', id: 'user-001', name: '山田 太郎' }
        ],
        createdAt: '2026-01-19T10:00:00Z',
        updatedAt: '2026-01-25T14:30:00Z'
    },
    {
        id: 'room-002',
        scoutId: 'sc-002', // applied状態のスカウト
        participants: [
            { type: 'company', id: 'comp-001', name: 'B型事業所 リワークセンター東京' },
            { type: 'facility', id: 'fac-001', name: 'ひまわり福祉サービス' },
            { type: 'user', id: 'user-002', name: '鈴木 美咲' }
        ],
        createdAt: '2026-01-21T09:15:00Z',
        updatedAt: '2026-01-25T11:00:00Z'
    },
    {
        id: 'room-003',
        scoutId: 'sc-004', // in_progress状態のスカウト
        participants: [
            { type: 'company', id: 'comp-003', name: 'IT特化A型事業所 テックベース' },
            { type: 'facility', id: 'fac-001', name: 'ひまわり福祉サービス' },
            { type: 'user', id: 'user-003', name: '高橋 大輔' }
        ],
        createdAt: '2026-01-23T09:00:00Z',
        updatedAt: '2026-01-26T16:00:00Z'
    }
]

// チャットメッセージのモックデータ
export const chatMessages: ChatMessage[] = [
    // room-001のメッセージ (sc-005: 山田太郎 - オリーブ)
    {
        id: 'msg-001',
        roomId: 'room-001',
        senderId: 'comp-002',
        senderType: 'company',
        senderName: '佐藤 花子（オリーブ）',
        content: 'ご応募ありがとうございます。来週、見学にいらっしゃいませんか？',
        createdAt: '2026-01-19T10:30:00Z',
        readBy: ['comp-002', 'fac-001']
    },
    {
        id: 'msg-002',
        roomId: 'room-001',
        senderId: 'fac-001',
        senderType: 'facility',
        senderName: '山本（ひまわり福祉）',
        content: 'ご連絡ありがとうございます。山田さんに確認したところ、来週火曜日か水曜日でしたら都合が良いとのことです。',
        createdAt: '2026-01-19T14:00:00Z',
        readBy: ['comp-002', 'fac-001']
    },
    {
        id: 'msg-003',
        roomId: 'room-001',
        senderId: 'comp-002',
        senderType: 'company',
        senderName: '佐藤 花子（オリーブ）',
        content: 'では、1月28日（火）10:00にお待ちしております。当日は受付で「見学で来た」とお伝えください。',
        createdAt: '2026-01-20T09:00:00Z',
        readBy: ['comp-002', 'fac-001']
    },
    {
        id: 'msg-004',
        roomId: 'room-001',
        senderId: 'fac-001',
        senderType: 'facility',
        senderName: '山本（ひまわり福祉）',
        content: '承知いたしました。当日は私も同行いたします。よろしくお願いいたします。',
        createdAt: '2026-01-20T10:30:00Z',
        readBy: ['comp-002', 'fac-001']
    },

    // room-002のメッセージ (sc-002: 鈴木美咲 - リワークセンター)
    {
        id: 'msg-005',
        roomId: 'room-002',
        senderId: 'comp-001',
        senderType: 'company',
        senderName: '田中 一郎（リワークセンター）',
        content: 'ご応募いただきありがとうございます。まずはお電話でお話しできればと思います。ご都合の良い日時を教えていただけますか？',
        createdAt: '2026-01-21T10:00:00Z',
        readBy: ['comp-001', 'fac-001']
    },
    {
        id: 'msg-006',
        roomId: 'room-002',
        senderId: 'fac-001',
        senderType: 'facility',
        senderName: '山本（ひまわり福祉）',
        content: '鈴木さんは平日の午後でしたらお電話可能です。13:00〜17:00の間でご連絡いただければ幸いです。',
        createdAt: '2026-01-21T14:30:00Z',
        readBy: ['comp-001', 'fac-001']
    },

    // room-003のメッセージ (sc-004: 高橋大輔 - テックベース)
    {
        id: 'msg-007',
        roomId: 'room-003',
        senderId: 'comp-003',
        senderType: 'company',
        senderName: '伊藤 実（テックベース）',
        content: 'Web制作のスキルをお持ちとのこと、とても興味深く拝見しました。ポートフォリオがあればぜひ拝見したいのですが、いかがでしょうか？',
        createdAt: '2026-01-23T10:00:00Z',
        readBy: ['comp-003', 'fac-001']
    },
    {
        id: 'msg-008',
        roomId: 'room-003',
        senderId: 'fac-001',
        senderType: 'facility',
        senderName: '山本（ひまわり福祉）',
        content: '高橋さんのポートフォリオURLをお送りします。\nhttps://portfolio.example.com/takahashi',
        createdAt: '2026-01-23T14:00:00Z',
        readBy: ['comp-003', 'fac-001']
    },
    {
        id: 'msg-009',
        roomId: 'room-003',
        senderId: 'comp-003',
        senderType: 'company',
        senderName: '伊藤 実（テックベース）',
        content: '素晴らしいポートフォリオですね！ぜひ一度オンラインで面談いただけないでしょうか。Zoomで30分ほどお時間いただければと思います。',
        createdAt: '2026-01-24T09:30:00Z',
        readBy: ['comp-003', 'fac-001']
    },
    {
        id: 'msg-010',
        roomId: 'room-003',
        senderId: 'fac-001',
        senderType: 'facility',
        senderName: '山本（ひまわり福祉）',
        content: '高橋さんに確認したところ、来週の月曜日か火曜日の午前中でしたら対応可能とのことです。',
        createdAt: '2026-01-24T15:00:00Z',
        readBy: ['comp-003', 'fac-001']
    }
]

// ヘルパー関数
export const getChatRoomByScoutId = (scoutId: string): ChatRoom | undefined => {
    return chatRooms.find(room => room.scoutId === scoutId)
}

export const getMessagesByRoomId = (roomId: string): ChatMessage[] => {
    return chatMessages
        .filter(msg => msg.roomId === roomId)
        .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
}

export const getUnreadCount = (roomId: string, readerId: string): number => {
    return chatMessages
        .filter(msg => msg.roomId === roomId && !msg.readBy.includes(readerId))
        .length
}

export const formatMessageTime = (dateString: string): string => {
    const date = new Date(dateString)
    const now = new Date()
    const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24))

    if (diffDays === 0) {
        return date.toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' })
    } else if (diffDays === 1) {
        return '昨日 ' + date.toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' })
    } else if (diffDays < 7) {
        const days = ['日', '月', '火', '水', '木', '金', '土']
        return days[date.getDay()] + '曜日 ' + date.toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' })
    } else {
        return date.toLocaleDateString('ja-JP', { month: 'short', day: 'numeric' }) + ' ' +
            date.toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' })
    }
}
