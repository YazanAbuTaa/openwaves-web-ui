"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import { useStore } from "@/store/useStore"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Send, Bot, User } from "lucide-react"

export function LabWorkspace() {
  const params = useParams()
  const labId = params.labId as string
  const { agents } = useStore()
  
  // Find agent for this lab (simplified mapping)
  const agent = agents.find(a => 
    (labId === 'ai-ml' && a.role === 'AI/ML') ||
    (labId === 'ui-ux' && a.role === 'UI/UX') ||
    (labId === 'business-insights' && a.role === 'Business Insights') ||
    (labId === 'devops' && a.role === 'DevOps') ||
    (labId === 'full-stack' && a.role === 'Full Stack')
  )

  const [messages, setMessages] = useState<{role: 'user' | 'agent', content: string}[]>([
    { role: 'agent', content: `Hello! I am ${agent?.name}, your ${agent?.role} supervisor. How can I assist you today?` }
  ])
  const [input, setInput] = useState("")

  const handleSend = () => {
    if (!input.trim()) return
    
    const newMessages = [...messages, { role: 'user' as const, content: input }]
    setMessages(newMessages)
    setInput("")

    // Simulate agent response
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'agent', content: `I'm processing your request regarding "${input}". I'll update the workspace shortly.` }])
    }, 1000)
  }

  return (
    <div className="flex h-full flex-col gap-4 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold capitalize">{labId.replace('-', ' ')} Lab</h1>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Bot className="h-4 w-4" />
          <span>Supervisor: {agent?.name} ({agent?.status})</span>
        </div>
      </div>

      <div className="flex flex-1 gap-6 overflow-hidden">
        {/* Chat Area */}
        <Card className="flex w-1/3 flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex gap-2 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${m.role === 'agent' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                  {m.role === 'agent' ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
                </div>
                <div className={`rounded-lg p-3 text-sm ${m.role === 'agent' ? 'bg-muted' : 'bg-primary text-primary-foreground'}`}>
                  {m.content}
                </div>
              </div>
            ))}
          </div>
          <div className="border-t p-4">
            <form onSubmit={(e) => { e.preventDefault(); handleSend() }} className="flex gap-2">
              <Input 
                value={input} 
                onChange={(e) => setInput(e.target.value)} 
                placeholder="Ask the supervisor..." 
              />
              <Button type="submit" size="icon">
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </Card>

        {/* Workspace Area */}
        <Card className="flex-1 overflow-hidden">
          <Tabs defaultValue="logs" className="flex h-full flex-col">
            <div className="border-b px-4 py-2">
              <TabsList>
                <TabsTrigger value="logs">Activity Logs</TabsTrigger>
                <TabsTrigger value="code">Code Artifacts</TabsTrigger>
                <TabsTrigger value="preview">Preview</TabsTrigger>
              </TabsList>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <TabsContent value="logs" className="m-0 h-full">
                <div className="font-mono text-sm text-muted-foreground">
                  <p>[System] Lab initialized.</p>
                  <p>[System] Agent {agent?.name} connected.</p>
                  <p>[System] Waiting for project assignment...</p>
                </div>
              </TabsContent>
              <TabsContent value="code" className="m-0 h-full">
                <div className="flex h-full items-center justify-center text-muted-foreground">
                  No code generated yet.
                </div>
              </TabsContent>
              <TabsContent value="preview" className="m-0 h-full">
                <div className="flex h-full items-center justify-center text-muted-foreground">
                  No preview available.
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </Card>
      </div>
    </div>
  )
}