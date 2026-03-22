"use client";

import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Bot, Send, User, Loader2, Trash2, Sparkles } from "lucide-react";
import { aiApi } from "@/lib/api";
import { MarkdownRenderer } from "@/components/ui/markdown-renderer";

interface Message {
  role: "user" | "model";
  content: string;
}

const SUGGESTIONS = [
  "What crops should I plant this Kharif season?",
  "Explain MSP and how it protects farmers",
  "How do I assess risk for my wheat contract?",
  "What is the current outlook for soybean prices?",
  "How can I join the risk pool?",
  "Tips to negotiate better contract prices",
];

function MessageBubble({ msg }: { msg: Message }) {
  const isUser = msg.role === "user";
  return (
    <div className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}>
      <div
        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
          isUser ? "bg-green-600" : "bg-green-100"
        }`}
      >
        {isUser ? (
          <User className="h-4 w-4 text-white" />
        ) : (
          <Bot className="h-4 w-4 text-green-700" />
        )}
      </div>
      <div
        className={`max-w-[75%] rounded-2xl px-4 py-3 ${
          isUser
            ? "bg-green-600 text-white rounded-tr-sm text-sm leading-relaxed"
            : "bg-gray-100 text-gray-800 rounded-tl-sm"
        }`}
      >
        {isUser ? (
          <span style={{ whiteSpace: "pre-wrap" }}>{msg.content}</span>
        ) : (
          <MarkdownRenderer content={msg.content} />
        )}
      </div>
    </div>
  );
}

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      content:
        "Hello! I'm AgriBot, your AI farming assistant powered by Gemini. I can help you with crop planning, contract advice, market insights, risk assessment, and government schemes.\n\nWhat would you like to know today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function sendMessage(text?: string) {
    const messageText = text || input.trim();
    if (!messageText || loading) return;

    const userMsg: Message = { role: "user", content: messageText };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      // Pass history excluding the initial bot greeting for cleaner context
      const history = newMessages.slice(1, -1).map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await aiApi.chat(messageText, history);
      const botReply: Message = {
        role: "model",
        content:
          res.data.status === "success"
            ? res.data.response
            : `Error: ${res.data.error}`,
      };
      setMessages([...newMessages, botReply]);
    } catch {
      setMessages([
        ...newMessages,
        {
          role: "model",
          content:
            "Sorry, I couldn't connect to the AI service. Please check that the backend is running and your GEMINI_API_KEY is set.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function clearChat() {
    setMessages([
      {
        role: "model",
        content:
          "Chat cleared. How can I help you with your farming needs today?",
      },
    ]);
  }

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-green-600" />
            AI Farming Assistant
          </h1>
          <p className="text-gray-500 mt-1">
            Powered by Gemini 2.5 Flash Lite — ask anything about farming,
            contracts & markets
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge className="bg-green-100 text-green-700">
            gemini-2.5-flash-lite
          </Badge>
          <Button variant="outline" size="sm" onClick={clearChat}>
            <Trash2 className="h-4 w-4 mr-1" /> Clear
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1">
        {/* Suggestions Panel */}
        <Card className="lg:col-span-1 h-fit">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-gray-600">
              Quick Questions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => sendMessage(s)}
                disabled={loading}
                className="w-full text-left text-xs text-gray-600 hover:text-green-700 hover:bg-green-50 p-2 rounded-lg border border-transparent hover:border-green-200 transition-colors disabled:opacity-50"
              >
                {s}
              </button>
            ))}
          </CardContent>
        </Card>

        {/* Chat Panel */}
        <Card className="lg:col-span-3 flex flex-col" style={{ height: "65vh" }}>
          <CardHeader className="pb-3 border-b">
            <CardTitle className="text-base flex items-center gap-2">
              <Bot className="h-5 w-5 text-green-600" />
              AgriBot
              <span className="text-xs font-normal text-gray-400 ml-auto">
                {messages.length - 1} messages
              </span>
            </CardTitle>
          </CardHeader>

          {/* Messages */}
          <CardContent className="flex-1 overflow-y-auto py-4 space-y-4">
            {messages.map((msg, i) => (
              <MessageBubble key={i} msg={msg} />
            ))}
            {loading && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                  <Bot className="h-4 w-4 text-green-700" />
                </div>
                <div className="bg-gray-100 rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin text-green-600" />
                  <span className="text-sm text-gray-500">AgriBot is thinking…</span>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </CardContent>

          {/* Input */}
          <div className="p-4 border-t">
            <div className="flex gap-2">
              <Textarea
                placeholder="Ask about crops, contracts, market prices, risk management…"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                className="resize-none min-h-[44px] max-h-32"
                rows={1}
                disabled={loading}
              />
              <Button
                onClick={() => sendMessage()}
                disabled={!input.trim() || loading}
                className="bg-green-600 hover:bg-green-700 self-end"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
              </Button>
            </div>
            <p className="text-xs text-gray-400 mt-1.5">
              Press Enter to send · Shift+Enter for new line
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
