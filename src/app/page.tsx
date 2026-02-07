'use client'

import { useState } from 'react'
import { Sidebar } from '@/components/chat/Sidebar'
import { ChatInterface } from '@/components/chat/ChatInterface'
import { SignedIn, SignedOut, RedirectToSignIn } from '@clerk/nextjs'

export default function HomePage() {
  const [selectedChatId, setSelectedChatId] = useState<number | null>(1)
  const [chatHistory, setChatHistory] = useState<Array<{ id: number, title: string }>>([
    { id: 1, title: 'Project Planning' }
  ])

  const handleNewChat = () => {
    const newChatId = chatHistory.length + 1
    const newChat = {
      id: newChatId,
      title: `New Chat ${newChatId}`
    }
    setChatHistory([newChat, ...chatHistory])
    setSelectedChatId(newChatId)
  }

  const handleSelectChat = (id: number) => {
    setSelectedChatId(id)
  }

  return (
    <>
      <SignedIn>
        <div className="flex h-screen overflow-hidden">
          <Sidebar
            onNewChat={handleNewChat}
            onSelectChat={handleSelectChat}
            selectedChatId={selectedChatId}
          />
          <main className="flex-1">
            <ChatInterface activeChatId={selectedChatId} />
          </main>
        </div>
      </SignedIn>

      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
    </>
  )
}
