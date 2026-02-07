'use client'

import { useState } from 'react'
import { UserButton, useUser, useClerk } from '@clerk/nextjs'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
    MessageSquare,
    Plus,
    Moon,
    Sun,
    LogOut,
    ChevronRight,
    GraduationCap
} from 'lucide-react'
import { useTheme } from 'next-themes'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const chatHistory = [
    { id: 1, title: 'Project Planning', date: 'Today', unread: false },
    { id: 2, title: 'Design System', date: 'Yesterday', unread: true },
    { id: 3, title: 'API Architecture', date: 'Jan 15', unread: false },
    { id: 4, title: 'UI Components', date: 'Jan 10', unread: false },
    { id: 5, title: 'Team Sync', date: 'Jan 5', unread: false },
]

interface SidebarProps {
    onNewChat: () => void
    onSelectChat: (id: number) => void
    selectedChatId: number | null
}

export function Sidebar({ onNewChat, onSelectChat, selectedChatId }: SidebarProps) {
    const { user } = useUser()
    const { signOut } = useClerk() // FIX: Added useClerk for signOut
    const { theme, setTheme } = useTheme()
    const [activeTheme, setActiveTheme] = useState(theme || 'light') // Default to light

    const handleThemeChange = (newTheme: string) => {
        setActiveTheme(newTheme)
        setTheme(newTheme)
    }

    const handleSignOut = () => {
        signOut({ redirectUrl: '/sign-in' }) // 👈 redirect after sign out
    }


    return (
        <div className="w-64 h-screen bg-background/50 border-r border-border/50 flex flex-col backdrop-blur-sm">
            {/* Header */}
            <div className="p-5 border-b border-border/50">
                <div className="flex items-center gap-2 mb-4 px-2">
                    <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-foreground/90 to-foreground/70 flex items-center justify-center">
                        <GraduationCap className="h-4 w-4 text-background" />
                    </div>
                    <span className="font-semibold tracking-tight">Placement AI</span>
                </div>
                <Button
                    onClick={onNewChat}
                    className="w-full bg-foreground hover:bg-foreground/90 text-background rounded-lg h-11 font-medium transition-all duration-200 hover:scale-[1.02]"
                >
                    <Plus className="mr-2 h-4 w-4" />
                    New Chat
                </Button>
            </div>

            {/* Chat History */}
            <div className="flex-1 overflow-y-auto p-3">
                <div className="flex items-center justify-between mb-3 px-2">
                    <h3 className="text-xs font-medium text-muted-foreground tracking-wide">RECENT</h3>
                    <Badge variant="outline" className="text-xs font-normal">{chatHistory.length}</Badge>
                </div>
                <div className="space-y-0.5">
                    {chatHistory.map((chat) => (
                        <Button
                            key={chat.id}
                            variant={selectedChatId === chat.id ? 'secondary' : 'ghost'}
                            className={`w-full justify-start text-left h-auto py-2.5 px-3 rounded-lg transition-all duration-150 ${selectedChatId === chat.id
                                    ? 'bg-secondary/50 border border-border/50'
                                    : 'hover:bg-secondary/30'
                                }`}
                            onClick={() => onSelectChat(chat.id)}
                        >
                            <div className="flex items-center gap-3 w-full">
                                <MessageSquare className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium truncate">{chat.title}</p>
                                    <p className="text-xs text-muted-foreground mt-0.5">{chat.date}</p>
                                </div>
                                <ChevronRight className={`h-3.5 w-3.5 text-muted-foreground transition-transform ${selectedChatId === chat.id ? 'opacity-100' : 'opacity-0'
                                    }`} />
                            </div>
                        </Button>
                    ))}
                </div>
            </div>

            {/* User Profile Section */}
            <div className="p-4 border-t border-border/50">
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="w-full justify-start h-auto p-2.5 rounded-lg hover:bg-secondary/30">
                            <div className="flex items-center gap-3 w-full">
                                <Avatar className="h-9 w-9 border border-border/50">
                                    <AvatarImage src={user?.imageUrl} />
                                    <AvatarFallback className="bg-foreground text-background font-medium">
                                        {user?.firstName?.[0]}{user?.lastName?.[0]}
                                    </AvatarFallback>
                                </Avatar>
                                <div className="flex-1 text-left">
                                    <p className="text-sm font-medium truncate">
                                        {user?.fullName || 'User'}
                                    </p>
                                    <p className="text-xs text-muted-foreground truncate">
                                        {user?.primaryEmailAddress?.emailAddress}
                                    </p>
                                </div>
                            </div>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                        className="w-56 rounded-xl border border-border/50 shadow-lg p-2"
                        align="start"
                        side="bottom"
                        sideOffset={5}   // vertical spacing from trigger
                        alignOffset={0.3} // shift it right by 12px
                    >


                        <DropdownMenuLabel className="font-normal text-muted-foreground">
                            Account
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator className="bg-border/50" />

                        {/* Theme Selector - Updated */}
                        <div className="px-2 py-2.5">
                            <div className="flex items-center justify-between">
                                <span className="text-sm">Theme</span>
                                <div className="flex gap-1.5">
                                    <Button
                                        size="sm"
                                        variant={activeTheme === 'light' ? 'default' : 'outline'}
                                        onClick={() => handleThemeChange('light')}
                                        className="h-8 w-8 p-0 rounded-md flex items-center justify-center bg-foreground text-background hover:bg-foreground/90"
                                    >
                                        <Sun className="h-4 w-4" />
                                    </Button>

                                    <Button
                                        size="sm"
                                        variant={activeTheme === 'dark' ? 'default' : 'outline'}
                                        onClick={() => handleThemeChange('dark')}
                                        className="h-8 w-8 p-0 rounded-md flex items-center justify-center border-border hover:bg-secondary"
                                    >
                                        <Moon className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        </div>


                        <DropdownMenuSeparator className="bg-border/50" />
                        <DropdownMenuItem
                            className="rounded-lg text-sm text-red-500 flex items-center gap-2 focus:text-red-500 focus:bg-red-50 dark:focus:bg-red-950/30"
                            onClick={handleSignOut}
                        >
                            <LogOut className="h-4 w-4" />
                            <span>Sign Out</span>
                        </DropdownMenuItem>

                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </div>
    )
}
