import React, { useState, useRef, useEffect } from "react";
import { Sparkles, Send, X, Bot, User } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { samplePrompts, mockAIResponses, defaultAIResponse } from "../../mock";

const initialMessage = {
  role: "assistant",
  content:
    "Hey! I'm a demo AI assistant — the same pattern Animesh integrates into his SaaS products. Try a sample prompt below.",
};

const AIAssistant = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([initialMessage]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing, open]);

  const send = (text) => {
    const msg = (text ?? input).trim();
    if (!msg) return;

    setMessages((m) => [...m, { role: "user", content: msg }]);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      const reply = mockAIResponses[msg] || defaultAIResponse;
      setMessages((m) => [...m, { role: "assistant", content: reply }]);
      setTyping(false);
    }, 900);
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return (
    <>
      {/* Floating trigger */}
      <button
        onClick={() => setOpen(true)}
        className={`fixed bottom-6 right-6 z-30 group inline-flex items-center gap-2 pl-3 pr-4 py-3 rounded-full border border-emerald-500/40 bg-zinc-900/90 backdrop-blur-md shadow-2xl shadow-emerald-500/10 text-zinc-100 hover:border-emerald-400 hover:bg-zinc-900 transition-all ${
          open ? "opacity-0 pointer-events-none scale-95" : "opacity-100 scale-100"
        }`}
      >
        <span className="w-8 h-8 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
          <Sparkles className="w-4 h-4 text-emerald-400" />
        </span>
        <span className="text-sm font-medium">AI Assistant</span>
        <span className="hidden sm:block text-[10px] font-mono text-zinc-500 ml-1">
          demo
        </span>
      </button>

      {/* Panel */}
      <div
        className={`fixed bottom-6 right-6 z-40 w-[calc(100%-3rem)] sm:w-[400px] h-[540px] max-h-[80vh] rounded-2xl border border-zinc-800 bg-zinc-950/95 backdrop-blur-xl shadow-2xl shadow-black/50 flex flex-col overflow-hidden transition-all duration-300 ${
          open
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800 bg-gradient-to-r from-emerald-500/5 to-transparent">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-emerald-400" />
            </div>
            <div>
              <div className="text-sm font-semibold text-zinc-100 leading-tight">
                AI Assistant
              </div>
              <div className="text-[10px] font-mono text-emerald-400/80 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                online • demo
              </div>
            </div>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="w-8 h-8 rounded-md text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 flex items-center justify-center transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex gap-2 ${
                m.role === "user" ? "flex-row-reverse" : "flex-row"
              }`}
            >
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                  m.role === "user"
                    ? "bg-zinc-800 text-zinc-300"
                    : "bg-emerald-500/15 border border-emerald-500/30 text-emerald-400"
                }`}
              >
                {m.role === "user" ? (
                  <User className="w-3.5 h-3.5" />
                ) : (
                  <Bot className="w-3.5 h-3.5" />
                )}
              </div>
              <div
                className={`max-w-[80%] px-3.5 py-2.5 rounded-xl text-sm leading-relaxed ${
                  m.role === "user"
                    ? "bg-emerald-500 text-zinc-950 font-medium rounded-tr-sm"
                    : "bg-zinc-900 border border-zinc-800 text-zinc-200 rounded-tl-sm"
                }`}
              >
                {m.content}
              </div>
            </div>
          ))}

          {typing && (
            <div className="flex gap-2">
              <div className="w-7 h-7 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
                <Bot className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <div className="px-3.5 py-3 rounded-xl bg-zinc-900 border border-zinc-800">
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sample prompts */}
        {messages.length <= 1 && (
          <div className="px-4 pb-2">
            <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 mb-2">
              Try a prompt
            </div>
            <div className="flex flex-wrap gap-1.5">
              {samplePrompts.map((p) => (
                <button
                  key={p}
                  onClick={() => send(p)}
                  className="text-xs px-2.5 py-1.5 rounded-md border border-zinc-800 bg-zinc-900/60 text-zinc-300 hover:border-emerald-500/40 hover:text-emerald-300 transition-colors"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="p-3 border-t border-zinc-800 bg-zinc-950">
          <div className="flex items-center gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Ask something..."
              className="bg-zinc-900 border-zinc-800 text-zinc-100 placeholder:text-zinc-600 focus-visible:ring-emerald-500/40 h-10"
            />
            <Button
              onClick={() => send()}
              disabled={!input.trim() || typing}
              size="icon"
              className="h-10 w-10 shrink-0 bg-emerald-500 hover:bg-emerald-400 text-zinc-950"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
          <div className="mt-2 text-[10px] font-mono text-zinc-600 text-center">
            This is a demo — responses are pre-crafted to showcase the pattern.
          </div>
        </div>
      </div>
    </>
  );
};

export default AIAssistant;
