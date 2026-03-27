"use client";
import { useState } from "react";
import { Message } from "@/types";
import ChatWindow from "@/components/ChatWindow";
import ChatInput from "@/components/ChatInput";

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async (content: string) => {
    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    const aiMsgId = crypto.randomUUID();

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!res.ok) {
        let errorText = "API call failed";
        try {
          const errData = await res.json();
          errorText = errData.error;
        } catch {
          errorText = await res.text();
        }
        throw new Error(errorText);
      }

      if (!res.body) throw new Error("No response body");

      
      setMessages((prev) => [
        ...prev,
        {
          id: aiMsgId,
          role: "assistant",
          content: "",
          timestamp: new Date(),
        },
      ]);

      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        if (!value) continue; 

        const chunk = decoder.decode(value, { stream: true });

        setMessages((prev) =>
          prev.map((m) =>
            m.id === aiMsgId
              ? { ...m, content: m.content + chunk }
              : m
          )
        );
      }
    } catch (error: any) {
      console.error("Error:", error.message);
      
      setMessages((prev) => {
        const messageExists = prev.some((m) => m.id === aiMsgId);
        if (messageExists) {
          return prev.map((m) =>
            m.id === aiMsgId
              ? { ...m, content: `⚠️ Error: ${error.message}` }
              : m
          );
        } else {
          return [
            ...prev,
            {
              id: aiMsgId,
              role: "assistant",
              content: `⚠️ Error: ${error.message}`,
              timestamp: new Date(),
            },
          ];
        }
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b px-6 py-4 flex items-center gap-3 shadow-sm">
        <div className="w-9 h-9 rounded-full bg-purple-600 flex items-center justify-center text-white font-bold">
          AI
        </div>
        <div>
          <h1 className="font-semibold text-gray-800">AI Assistant</h1>
          <p className="text-xs text-green-500">● Online</p>
        </div>
      </div>

      <ChatWindow messages={messages} isLoading={isLoading} />
      <ChatInput onSend={sendMessage} disabled={isLoading} />
    </div>
  );
}