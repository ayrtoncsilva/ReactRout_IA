import { useEffect, useRef, useState } from "react";
import type React from "react";
import { Avatar, AvatarFallback } from "~/components/ui/avatar";
import { Button } from "~/components/ui/button";
import { Card } from "~/components/ui/card";
import { Input } from "~/components/ui/input";
import { Send, Bot, User, Loader2 } from "lucide-react";

type Message = {
  id: string;
  content: string;
  role: "user" | "assistant";
  timestamp: Date;
};

export const handle = {
  title: "Chat",
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content: "Olá! Descreva a tarefa!",
      role: "assistant",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      content: input,
      role: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    // Simulate bot response after a delay
    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: `Thanks for your message! This is a simulated response to: "${input}"`,
        role: "assistant",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsLoading(false);
    }, 1000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-background via-background to-muted/10">
      {/* Área de mensagens com scroll e borda central */}
      <div className="flex-1 overflow-y-auto scroll-smooth relative">
        <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-border/40 via-border/50 to-transparent -translate-x-1/2 z-0" />
        <div className="container px-4 py-6 mx-auto max-w-5xl relative">
          <div className="space-y-6">
            {messages.map((message, index) => {
              const isUser = message.role === "user";
              return (
                <div
                  key={message.id}
                  className={`flex gap-4 animate-in fade-in-50 slide-in-from-bottom-4 duration-300 ${
                    isUser ? "flex-row-reverse" : "flex-row"
                  }`}
                >
                  <Avatar className={`w-10 h-10 border-2 ${isUser ? "border-primary/20" : "border-primary/30"} shrink-0`}>
                    <AvatarFallback
                      className={`${
                        isUser
                          ? "bg-gradient-to-br from-primary to-primary/80 text-primary-foreground"
                          : "bg-gradient-to-br from-muted to-muted/80 text-foreground"
                      } shadow-md`}
                    >
                      {isUser ? (
                        <User className="w-5 h-5" />
                      ) : (
                        <Bot className="w-5 h-5" />
                      )}
                    </AvatarFallback>
                  </Avatar>

                  <div className={`flex flex-col gap-2 ${isUser ? "items-end" : "items-start"} max-w-[75%]`}>
                    <Card
                      className={`px-5 py-4 shadow-md transition-all duration-200 hover:shadow-lg ${
                        isUser
                          ? "bg-gradient-to-br from-primary to-primary/90 text-primary-foreground rounded-2xl rounded-tr-sm"
                          : "bg-card border-border/50 rounded-2xl rounded-tl-sm"
                      }`}
                    >
                      <p className={`leading-relaxed text-pretty whitespace-pre-wrap ${
                        isUser ? "text-primary-foreground" : "text-card-foreground"
                      }`}>
                        {message.content}
                      </p>
                    </Card>
                    <p className="text-xs text-muted-foreground px-2">
                      {message.timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                </div>
              );
            })}
            
            {isLoading && (
              <div className="flex gap-4 animate-in fade-in-50 slide-in-from-bottom-4 duration-300">
                <Avatar className="w-10 h-10 border-2 border-primary/30 shrink-0">
                  <AvatarFallback className="bg-gradient-to-br from-muted to-muted/80 text-foreground shadow-md">
                    <Bot className="w-5 h-5" />
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col gap-2 items-start max-w-[75%]">
                  <Card className="px-5 py-4 shadow-md bg-card border-border/50 rounded-2xl rounded-tl-sm">
                    <div className="flex space-x-2 items-center">
                      <div className="h-2 w-2 rounded-full bg-current animate-bounce [animation-delay:0ms]" />
                      <div className="h-2 w-2 rounded-full bg-current animate-bounce [animation-delay:150ms]" />
                      <div className="h-2 w-2 rounded-full bg-current animate-bounce [animation-delay:300ms]" />
                    </div>
                  </Card>
                  <p className="text-xs text-muted-foreground px-2 flex items-center gap-1.5">
                    <Loader2 className="w-3 h-3 animate-spin" />
                    Digitando...
                  </p>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>
      </div>

      {/* Input melhorado */}
      <div className="border-t border-border/50 bg-card/80 backdrop-blur-sm sticky bottom-0 z-10">
        <div className="container px-4 py-4 mx-auto max-w-5xl">
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Input
                placeholder="Digite sua mensagem..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={isLoading}
                className="h-12 text-base rounded-2xl border-border/50 focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>
            <Button
              onClick={handleSendMessage}
              disabled={!input.trim() || isLoading}
              size="icon"
              className="h-12 w-12 rounded-2xl shrink-0 bg-gradient-to-br from-primary to-primary/80 hover:from-primary/90 hover:to-primary shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-105 active:scale-95"
            >
              {isLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <Send className="h-5 w-5" />
              )}
              <span className="sr-only">Enviar mensagem</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}