"use client"

import { useState } from "react"
import { useStore } from "@/store/useStore"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Bot, Users, Send, FileText, Presentation } from "lucide-react"
import { cn } from "@/lib/utils"

export default function BusinessIntelligenceLab() {
  const { openArtifact } = useStore()
  const [chatInput, setChatInput] = useState("")
  const [chatMessages, setChatMessages] = useState<{role: 'user' | 'agent', content: string}[]>([
    { role: 'agent', content: "Hello! I'm your Business Intelligence Analyst. Ask me to generate reports, charts, or analyze your data." }
  ]);

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput;
    setChatMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setChatInput("");

    // Simulate AI Logic
    setTimeout(() => {
      let responseMsg = "I've processed your request.";
      
      if (userMsg.toLowerCase().includes("report") || userMsg.toLowerCase().includes("chart")) {
        openArtifact({
          id: `report-${Date.now()}`,
          title: 'Q3 Sales Report',
          type: 'report',
          content: { elements: [] }, // Initial data
          isOpen: true,
          isMinimized: false
        });
        responseMsg = "I've generated a new Report artifact for you. You can configure it in the window.";
      } else if (userMsg.toLowerCase().includes("slide")) {
        openArtifact({
          id: `slides-${Date.now()}`,
          title: 'Q3 Presentation Deck',
          type: 'slides',
          content: {},
          isOpen: true,
          isMinimized: false
        });
        responseMsg = "I've created a Slide Deck artifact. Opening it now.";
      }

      setChatMessages(prev => [...prev, { role: 'agent', content: responseMsg }]);
    }, 1000);
  };

  return (
    <div className="flex h-full bg-background text-foreground font-sans overflow-hidden">
      
      {/* 1. LEFT SIDEBAR (Chat & History) - Now takes full width of lab area since artifacts float */}
      <div className="flex-1 flex flex-col z-20 max-w-3xl mx-auto w-full p-6">
        <div className="p-4 border-b flex items-center space-x-3 mb-4">
          <div className="bg-primary/10 p-2 rounded-lg">
            <Bot className="text-primary h-6 w-6" />
          </div>
          <div>
            <h1 className="font-bold tracking-tight">BI Analyst</h1>
            <p className="text-xs text-muted-foreground">Automated Insights</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/10 rounded-lg border mb-4">
           {chatMessages.map((msg, i) => (
             <div key={i} className={cn("flex gap-3", msg.role === 'user' ? "flex-row-reverse" : "")}>
               <div className={cn(
                 "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
                 msg.role === 'agent' ? "bg-primary/10 text-primary" : "bg-muted text-foreground"
               )}>
                 {msg.role === 'agent' ? <Bot size={14} /> : <Users size={14} />}
               </div>
               <div className={cn(
                 "p-3 rounded-lg text-sm max-w-[80%]",
                 msg.role === 'agent' ? "bg-muted" : "bg-primary text-primary-foreground"
               )}>
                 {msg.content}
               </div>
             </div>
           ))}
        </div>

        <div className="p-4 border rounded-lg bg-background">
          <form onSubmit={handleChatSubmit} className="flex gap-2">
            <Input 
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ask for a report or slide deck..."
              className="bg-background"
            />
            <Button type="submit" size="icon">
              <Send size={16} />
            </Button>
          </form>
          <div className="flex gap-2 mt-2">
             <Button variant="outline" size="sm" onClick={() => setChatInput("Generate a sales report")}>
               <FileText size={12} className="mr-1" /> Sales Report
             </Button>
             <Button variant="outline" size="sm" onClick={() => setChatInput("Create a slide deck")}>
               <Presentation size={12} className="mr-1" /> Slide Deck
             </Button>
          </div>
        </div>
      </div>
    </div>
  );
}