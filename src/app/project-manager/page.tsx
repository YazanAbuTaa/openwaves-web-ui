"use client"

import { useStore } from "@/store/useStore"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Bot, Play } from "lucide-react"

export default function ProjectManagerPage() {
  const { projects, agents } = useStore()

  return (
    <div className="flex h-full flex-col gap-6 p-6">
      <h1 className="text-3xl font-bold tracking-tight">Project Manager</h1>
      
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Active Projects */}
        <Card className="h-full">
          <CardHeader>
            <CardTitle>Active Projects</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {projects.length === 0 ? (
              <p className="text-muted-foreground">No active projects.</p>
            ) : (
              projects.map(project => (
                <div key={project.id} className="flex items-center justify-between rounded-lg border p-4">
                  <div>
                    <h3 className="font-semibold">{project.name}</h3>
                    <p className="text-sm text-muted-foreground">Stage {project.currentStage}: {project.status}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-right text-sm">
                      <p className="font-medium">{project.progress}%</p>
                      <p className="text-muted-foreground">Progress</p>
                    </div>
                    <Button size="icon" variant="ghost">
                      <Play className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Agent Status */}
        <Card className="h-full">
          <CardHeader>
            <CardTitle>Agent Fleet Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {agents.map(agent => (
              <div key={agent.id} className="flex items-center justify-between rounded-lg border p-3">
                <div className="flex items-center gap-3">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-full ${agent.status === 'busy' ? 'bg-yellow-100 text-yellow-600' : 'bg-green-100 text-green-600'}`}>
                    <Bot className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-medium">{agent.name}</h3>
                    <p className="text-xs text-muted-foreground">{agent.role}</p>
                  </div>
                </div>
                <div className={`rounded-full px-2 py-1 text-xs font-medium ${agent.status === 'busy' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>
                  {agent.status.toUpperCase()}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}