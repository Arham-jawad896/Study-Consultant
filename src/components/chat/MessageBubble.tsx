import { Bot, User } from 'lucide-react'
import { cn } from '@/lib/utils'

interface MessageBubbleProps {
    message: {
        id: number
        content: string
        sender: 'user' | 'assistant'
        timestamp: string
    }
    userImage?: string   // 👈 add this
}

export function MessageBubble({ message, userImage }: MessageBubbleProps) {
    const isUser = message.sender === 'user'

    return (
        <div className={cn(
            'flex gap-3 max-w-3xl mx-auto',
            isUser ? 'flex-row-reverse' : 'flex-row'
        )}>
            <div className={cn(
                'flex-shrink-0 h-8 w-8 rounded-full overflow-hidden flex items-center justify-center',
                isUser
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-secondary-foreground'
            )}>
                {isUser ? (
                    <img
                        src={userImage} // ✅ now TypeScript knows what this is
                        alt="You"
                        className="h-full w-full object-cover"
                    />
                ) : (
                    <Bot className="h-4 w-4" />
                )}
            </div>

            <div className={cn(
                'flex flex-col space-y-1',
                isUser ? 'items-end' : 'items-start'
            )}>
                <div className={cn(
                    'rounded-2xl px-4 py-3 max-w-[80%]',
                    isUser
                        ? 'bg-primary text-primary-foreground rounded-tr-none'
                        : 'bg-secondary text-secondary-foreground rounded-tl-none'
                )}>
                    <p className="whitespace-pre-wrap">{message.content}</p>
                </div>
                <span className="text-xs text-muted-foreground px-1">
                    {message.timestamp}
                </span>
            </div>
        </div>
    )
}

