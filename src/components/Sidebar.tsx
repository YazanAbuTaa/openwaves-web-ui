"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useStore } from "@/store/useStore"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { 
  LayoutDashboard, 
  FlaskConical, 
  GitBranch, 
  Users, 
  Settings, 
  Plus,
  Bot,
  Activity
} from "lucide-react"

export function Sidebar() {
  const pathname = usePathname()
  const { projects, agents } = useStore()

  const labs = [
    { name: "AI/ML Lab", href: "/labs/ai-ml", icon: Bot },
    { name: "UI/UX Lab", href: "/labs/ui-ux", icon: LayoutDashboard },
    { name: "Business Insights", href: "/labs/business-insights", icon: Activity },
    { name: "DevOps Lab", href: "/labs/devops", icon: Settings },
    { name: "Full Stack Lab", href: "/labs/full-stack", icon: FlaskConical },
  ]

  const mainNav = [
    { name: "Project Manager", href: "/project-manager", icon: Users },
    { name: "Repositories", href: "/repositories", icon: GitBranch },
  ]

  return (
    <div className="flex h-full w-64 flex-col border-r bg-muted/10">
      <div className="flex h-14 items-center border-b px-4">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="text-xl font-bold text-primary">OpenWaves</span>
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto py-4">
        <div className="px-3 py-2">
          <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
            Labs
          </h2>
          <div className="space-y-1">
            {labs.map((lab) => (
              <Button
                key={lab.href}
                variant={pathname === lab.href ? "secondary" : "ghost"}
                className="w-full justify-start"
                asChild
              >
                <Link href={lab.href}>
                  <lab.icon className="mr-2 h-4 w-4" />
                  {lab.name}
                </Link>
              </Button>
            ))}
          </div>
        </div>

        <div className="px-3 py-2">
          <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
            Management
          </h2>
          <div className="space-y-1">
            {mainNav.map((item) => (
              <Button
                key={item.href}
                variant={pathname === item.href ? "secondary" : "ghost"}
                className="w-full justify-start"
                asChild
              >
                <Link href={item.href}>
                  <item.icon className="mr-2 h-4 w-4" />
                  {item.name}
                </Link>
              </Button>
            ))}
          </div>
        </div>

        <div className="px-3 py-2">
          <div className="flex items-center justify-between px-4">
            <h2 className="text-lg font-semibold tracking-tight">Projects</h2>
            <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
               <Link href="/new-project">
                  <Plus className="h-4 w-4" />
               </Link>
            </Button>
          </div>
          <div className="mt-2 space-y-1">
            {projects.length === 0 ? (
               <p className="px-4 text-sm text-muted-foreground">No active projects</p>
            ) : (
              projects.map((project) => (
                <div key={project.id} className="flex flex-col gap-1 rounded-md border p-2 text-sm hover:bg-accent">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{project.name}</span>
                    <span className={cn("h-2 w-2 rounded-full", {
                      "bg-green-500": project.status === "completed",
                      "bg-yellow-500": project.status === "in_progress",
                      "bg-blue-500": project.status === "planning",
                      "bg-red-500": project.status === "error",
                    })} />
                  </div>
                  {project.agentId && (
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Bot className="h-3 w-3" />
                      {agents.find(a => a.id === project.agentId)?.name || 'Agent'}
                    </div>
                  )}
                  <div className="h-1 w-full rounded-full bg-muted">
                    <div 
                      className="h-full rounded-full bg-primary transition-all" 
                      style={{ width: `${project.progress}%` }} 
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}