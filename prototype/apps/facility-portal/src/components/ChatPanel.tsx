import { useState, useRef, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
    MessageCircle,
    Send,
    ChevronDown,
    ChevronUp,
    Building2,
    Home,
    User
} from 'lucide-react'
import {
    getChatRoomByScoutId,
    getMessagesByRoomId,
    formatMessageTime,
    type ChatMessage,
    type ChatRoom
} from '@/data/chatMock'
import { toast } from 'sonner'

interface ChatPanelProps {
    scoutId: string
    currentUserId: string  // 現在のユーザーID（企業/事業所）
    currentUserType: 'company' | 'facility'
    currentUserName: string
    fullHeight?: boolean  // 2ペインレイアウト用のフル高さモード
}

export default function ChatPanel({ scoutId, currentUserId, currentUserType, currentUserName, fullHeight = false }: ChatPanelProps) {
    const [isExpanded, setIsExpanded] = useState(true)
    const [messages, setMessages] = useState<ChatMessage[]>([])
    const [inputValue, setInputValue] = useState('')
    const [room, setRoom] = useState<ChatRoom | undefined>()
    const messagesEndRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const chatRoom = getChatRoomByScoutId(scoutId)
        setRoom(chatRoom)
        if (chatRoom) {
            setMessages(getMessagesByRoomId(chatRoom.id))
        }
    }, [scoutId])

    useEffect(() => {
        if (messagesEndRef.current) {
            messagesEndRef.current.scrollIntoView({ behavior: 'smooth' })
        }
    }, [messages])

    const handleSendMessage = () => {
        if (!inputValue.trim()) return

        const newMessage: ChatMessage = {
            id: `msg-${Date.now()}`,
            roomId: room?.id || `new-room-${scoutId}`,
            senderId: currentUserId,
            senderType: currentUserType,
            senderName: currentUserName,
            content: inputValue.trim(),
            createdAt: new Date().toISOString(),
            readBy: [currentUserId]
        }

        setMessages(prev => [...prev, newMessage])
        setInputValue('')
        toast.success('メッセージを送信しました')
    }

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            handleSendMessage()
        }
    }

    const getSenderIcon = (type: 'company' | 'facility' | 'user') => {
        switch (type) {
            case 'company':
                return <Building2 className="w-4 h-4" />
            case 'facility':
                return <Home className="w-4 h-4" />
            case 'user':
                return <User className="w-4 h-4" />
        }
    }

    const getSenderColor = (type: 'company' | 'facility' | 'user') => {
        switch (type) {
            case 'company':
                return 'bg-blue-100 text-blue-700'
            case 'facility':
                return 'bg-emerald-100 text-emerald-700'
            case 'user':
                return 'bg-purple-100 text-purple-700'
        }
    }

    // フル高さモードのレンダリング
    if (fullHeight) {
        return (
            <div className="h-full flex flex-col bg-white">
                {/* ヘッダー */}
                <div className="flex-shrink-0 px-6 py-4 border-b border-slate-200">
                    <div className="flex items-center justify-between">
                        <h2 className="font-semibold text-slate-800 flex items-center gap-2">
                            <MessageCircle className="w-5 h-5 text-blue-600" />
                            チャット
                            {messages.length > 0 && (
                                <Badge variant="secondary" className="text-xs">
                                    {messages.length}件
                                </Badge>
                            )}
                        </h2>
                    </div>
                    {/* 参加者表示 */}
                    {room && (
                        <div className="flex flex-wrap gap-2 mt-3">
                            {room.participants.map((p, i) => (
                                <Badge
                                    key={i}
                                    variant="outline"
                                    className={`text-xs ${getSenderColor(p.type)}`}
                                >
                                    {getSenderIcon(p.type)}
                                    <span className="ml-1">{p.name}</span>
                                </Badge>
                            ))}
                        </div>
                    )}
                </div>

                {/* メッセージ一覧（スクロール領域） */}
                <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                    {messages.length === 0 ? (
                        <div className="h-full flex items-center justify-center">
                            <div className="text-center text-slate-400">
                                <MessageCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
                                <p className="text-sm">まだメッセージはありません</p>
                                <p className="text-xs mt-1">チャットを開始しましょう</p>
                            </div>
                        </div>
                    ) : (
                        messages.map((msg) => {
                            const isOwn = msg.senderType === currentUserType
                            return (
                                <div
                                    key={msg.id}
                                    className={`flex flex-col ${isOwn ? 'items-end' : 'items-start'}`}
                                >
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className={`text-xs font-medium ${getSenderColor(msg.senderType)} px-2 py-0.5 rounded`}>
                                            {msg.senderName}
                                        </span>
                                        <span className="text-xs text-slate-400">
                                            {formatMessageTime(msg.createdAt)}
                                        </span>
                                    </div>
                                    <div
                                        className={`max-w-[85%] px-4 py-2 rounded-2xl text-sm leading-relaxed ${isOwn
                                            ? 'bg-blue-600 text-white rounded-tr-none'
                                            : 'bg-slate-100 text-slate-700 rounded-tl-none'
                                            }`}
                                    >
                                        {msg.content.split('\n').map((line, i) => (
                                            <span key={i}>
                                                {line}
                                                {i < msg.content.split('\n').length - 1 && <br />}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )
                        })
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* 入力エリア（固定） */}
                <div className="flex-shrink-0 px-6 py-4 border-t border-slate-200 bg-white">
                    <div className="flex gap-2">
                        <Input
                            placeholder="メッセージを入力..."
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyPress={handleKeyPress}
                            className="flex-1"
                        />
                        <Button
                            onClick={handleSendMessage}
                            disabled={!inputValue.trim()}
                            className="bg-blue-600 hover:bg-blue-700"
                        >
                            <Send className="w-4 h-4" />
                        </Button>
                    </div>
                </div>
            </div>
        )
    }

    // 通常モード（カード表示）- room がない場合
    if (!room) {
        return (
            <Card className="border-0 shadow-lg">
                <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                        <CardTitle className="flex items-center gap-2 text-lg">
                            <MessageCircle className="w-5 h-5 text-blue-600" />
                            チャット
                            {messages.length > 0 && (
                                <Badge variant="secondary" className="text-xs">
                                    {messages.length}件
                                </Badge>
                            )}
                        </CardTitle>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    {/* メッセージ一覧 */}
                    <div className="max-h-80 overflow-y-auto space-y-4 pr-2">
                        {messages.length === 0 ? (
                            <div className="py-6 text-center text-slate-400">
                                <MessageCircle className="w-10 h-10 mx-auto mb-2 opacity-50" />
                                <p className="text-sm">チャットを開始しましょう</p>
                            </div>
                        ) : (
                            messages.map((msg) => {
                                const isOwn = msg.senderType === currentUserType
                                return (
                                    <div
                                        key={msg.id}
                                        className={`flex flex-col ${isOwn ? 'items-end' : 'items-start'}`}
                                    >
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className={`text-xs font-medium ${getSenderColor(msg.senderType)} px-2 py-0.5 rounded`}>
                                                {msg.senderName}
                                            </span>
                                            <span className="text-xs text-slate-400">
                                                {formatMessageTime(msg.createdAt)}
                                            </span>
                                        </div>
                                        <div
                                            className={`max-w-[85%] px-4 py-2 rounded-2xl text-sm leading-relaxed ${isOwn
                                                ? 'bg-blue-600 text-white rounded-tr-none'
                                                : 'bg-slate-100 text-slate-700 rounded-tl-none'
                                                }`}
                                        >
                                            {msg.content.split('\n').map((line, i) => (
                                                <span key={i}>
                                                    {line}
                                                    {i < msg.content.split('\n').length - 1 && <br />}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )
                            })
                        )}
                        <div ref={messagesEndRef} />
                    </div>
                    {/* 入力エリア */}
                    <div className="flex gap-2 pt-3 border-t border-slate-100">
                        <Input
                            placeholder="メッセージを入力..."
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyPress={handleKeyPress}
                            className="flex-1"
                        />
                        <Button
                            onClick={handleSendMessage}
                            disabled={!inputValue.trim()}
                            className="bg-blue-600 hover:bg-blue-700"
                        >
                            <Send className="w-4 h-4" />
                        </Button>
                    </div>
                </CardContent>
            </Card>
        )
    }

    // 通常モード（カード表示）- room がある場合
    return (
        <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2 text-lg">
                        <MessageCircle className="w-5 h-5 text-blue-600" />
                        チャット
                        {messages.length > 0 && (
                            <Badge variant="secondary" className="text-xs">
                                {messages.length}件
                            </Badge>
                        )}
                    </CardTitle>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="text-slate-500"
                    >
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </Button>
                </div>
            </CardHeader>

            {isExpanded && (
                <CardContent className="space-y-4">
                    {/* 参加者表示 */}
                    <div className="flex flex-wrap gap-2 pb-3 border-b border-slate-100">
                        {room.participants.map((p, i) => (
                            <Badge
                                key={i}
                                variant="outline"
                                className={`text-xs ${getSenderColor(p.type)}`}
                            >
                                {getSenderIcon(p.type)}
                                <span className="ml-1">{p.name}</span>
                            </Badge>
                        ))}
                    </div>

                    {/* メッセージ一覧 */}
                    <div className="max-h-80 overflow-y-auto space-y-4 pr-2">
                        {messages.length === 0 ? (
                            <div className="py-6 text-center text-slate-400">
                                <p className="text-sm">まだメッセージはありません</p>
                            </div>
                        ) : (
                            messages.map((msg) => {
                                const isOwn = msg.senderType === currentUserType
                                return (
                                    <div
                                        key={msg.id}
                                        className={`flex flex-col ${isOwn ? 'items-end' : 'items-start'}`}
                                    >
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className={`text-xs font-medium ${getSenderColor(msg.senderType)} px-2 py-0.5 rounded`}>
                                                {msg.senderName}
                                            </span>
                                            <span className="text-xs text-slate-400">
                                                {formatMessageTime(msg.createdAt)}
                                            </span>
                                        </div>
                                        <div
                                            className={`max-w-[85%] px-4 py-2 rounded-2xl text-sm leading-relaxed ${isOwn
                                                ? 'bg-blue-600 text-white rounded-tr-none'
                                                : 'bg-slate-100 text-slate-700 rounded-tl-none'
                                                }`}
                                        >
                                            {msg.content.split('\n').map((line, i) => (
                                                <span key={i}>
                                                    {line}
                                                    {i < msg.content.split('\n').length - 1 && <br />}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )
                            })
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* 入力エリア */}
                    <div className="flex gap-2 pt-3 border-t border-slate-100">
                        <Input
                            placeholder="メッセージを入力..."
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyPress={handleKeyPress}
                            className="flex-1"
                        />
                        <Button
                            onClick={handleSendMessage}
                            disabled={!inputValue.trim()}
                            className="bg-blue-600 hover:bg-blue-700"
                        >
                            <Send className="w-4 h-4" />
                        </Button>
                    </div>
                </CardContent>
            )}
        </Card>
    )
}
