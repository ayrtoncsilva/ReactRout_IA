import type React from "react"

import { useState } from "react"
import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport } from "ai"
import { Button } from "~/components/ui/button"
import { Card } from "~/components/ui/card"
import { Input } from "~/components/ui/input"
import { Avatar, AvatarFallback } from "~/components/ui/avatar"
import { Send, Bot, User } from "lucide-react"

export default function ChatPage() {
  const [input, setInput] = useState("")
  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || status !== "ready") return
    sendMessage({ text: input })
    setInput("")
  }

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container flex items-center gap-3 px-4 py-4 mx-auto max-w-4xl">
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary">
            <Bot className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-semibold text-lg text-foreground">AI Assistant</h1>
            <p className="text-muted-foreground text-sm">{status === "streaming" ? "Thinking..." : "Online"}</p>
          </div>
        </div>
      </header>

      {/* Messages */}
      <main className="container flex-1 px-4 py-6 mx-auto max-w-4xl overflow-y-auto">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full gap-6">
            <div className="flex items-center justify-center w-20 h-20 rounded-full bg-primary/10">
              <Bot className="w-10 h-10 text-primary" />
            </div>
            <div className="text-center">
              <h2 className="font-semibold text-2xl text-foreground">Start a conversation</h2>
              <p className="mt-2 text-muted-foreground">Ask me anything and I'll be happy to help</p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.role === "user" ? "flex-row-reverse" : "flex-row"}`}
              >
                <Avatar className="w-8 h-8">
                  <AvatarFallback className={message.role === "user" ? "bg-secondary" : "bg-primary"}>
                    {message.role === "user" ? (
                      <User className="w-4 h-4 text-secondary-foreground" />
                    ) : (
                      <Bot className="w-4 h-4 text-primary-foreground" />
                    )}
                  </AvatarFallback>
                </Avatar>

                <Card
                  className={`px-4 py-3 max-w-[80%] ${
                    message.role === "user" ? "bg-primary text-primary-foreground" : "bg-card text-card-foreground"
                  }`}
                >
                  {message.parts.map((part, index) => {
                    if (part.type === "text") {
                      return (
                        <p key={index} className="leading-relaxed text-pretty whitespace-pre-wrap">
                          {part.text}
                        </p>
                      )
                    }
                    return null
                  })}
                </Card>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Input */}
      <footer className="border-t border-border bg-card">
        <div className="container px-4 py-4 mx-auto max-w-4xl">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              disabled={status !== "ready"}
              className="flex-1"
            />
            <Button type="submit" size="icon" disabled={!input.trim() || status !== "ready"} className="shrink-0">
              <Send className="w-4 h-4" />
              <span className="sr-only">Send message</span>
            </Button>
          </form>
          <p className="mt-2 text-muted-foreground text-xs text-center">
            Powered by AI SDK v5 and the Vercel AI Gateway
          </p>
        </div>
      </footer>
    </div>
  )
}
