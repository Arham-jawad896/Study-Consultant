'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card } from '@/components/ui/card'
import { MessageBubble } from './MessageBubble'
import { Send, Bot, User } from 'lucide-react'
import { useUser } from '@clerk/nextjs'


interface Message {
    id: number
    content: string
    sender: 'user' | 'assistant'
    timestamp: string
}

const initialMessages: Message[] = [
    {
        id: 1,
        content: 'Hello! I\'m your AI assistant. How can I help you today?',
        sender: 'assistant',
        timestamp: '10:00 AM'
    },
    {
        id: 2,
        content: 'I need help with setting up a Next.js project with TypeScript.',
        sender: 'user',
        timestamp: '10:01 AM'
    }
]

interface ChatInterfaceProps {
    activeChatId: number | null
}

export function ChatInterface({ activeChatId }: ChatInterfaceProps) {
    const [messages, setMessages] = useState<Message[]>(initialMessages)
    const [input, setInput] = useState('')
    const { user } = useUser()  // 👈 get signed-in user

    const handleSend = () => {
        if (!input.trim()) return

        const newMessage: Message = {
            id: messages.length + 1,
            content: input,
            sender: 'user',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }

        setMessages([...messages, newMessage])
        setInput('')

        // Simulate AI response
        setTimeout(() => {
            const aiResponse: Message = {
                id: messages.length + 2,
                content: "I understand you're setting up Next.js with TypeScript. I recommend using the official Next.js CLI with the TypeScript template for the best experience.",
                sender: 'assistant',
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }
            setMessages(prev => [...prev, aiResponse])
        }, 1000)
    }

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            handleSend()
        }
    }

    return (
        <div className="flex-1 flex flex-col h-screen">
            {/* Chat Header */}
            <div className="border-b border-border p-4">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Bot className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                        <h2 className="font-semibold">
                            {activeChatId ? `Chat #${activeChatId}` : 'New Chat'}
                        </h2>
                        <p className="text-sm text-muted-foreground">
                            Placement AI • Personalized Study Consultant
                        </p>
                    </div>
                </div>
            </div>

            {/* Messages Container */}
            <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
                {messages.length > 0 ? (
                    messages.map((message) => (
                        <MessageBubble
                            key={message.id}
                            message={message}
                            userImage={user?.imageUrl} // 👈 pass signed-in user's profile pic
                        />
                    ))
                ) : (
                    <div className="h-full flex items-center justify-center">
                        <Card className="p-8 text-center max-w-md">
                            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                                <Bot className="h-8 w-8 text-primary" />
                            </div>
                            <h3 className="text-lg font-semibold mb-2">Start a conversation</h3>
                            <p className="text-muted-foreground">
                                This is a premium chat interface. Type your message below to begin chatting with the AI assistant.
                            </p>
                        </Card>
                    </div>
                )}
            </div>

            <div className="border-t border-border/30 bg-background/80 backdrop-blur-sm p-4">
                <div className="max-w-3xl mx-auto">
                    <div className="flex gap-3">
                        <Textarea
                            placeholder="Message Nexus..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={handleKeyDown}
                            className="min-h-[56px] max-h-[200px] resize-none rounded-xl border-border/50 bg-background/50 focus:bg-background transition-all duration-200 focus:ring-1 focus:ring-foreground/20 px-4 py-3"
                            rows={2}
                        />
                        <Button
                            onClick={handleSend}
                            disabled={!input.trim()}
                            className="self-end bg-foreground hover:bg-foreground/90 text-background h-[56px] px-5 rounded-xl font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                            size="lg"
                        >
                            <Send className="h-5 w-5" />
                        </Button>
                    </div>
                    <p className="text-xs text-muted-foreground text-center mt-3">
                        Premium interface • Press Enter to send
                    </p>
                </div>
            </div>
        </div>
    )
}
