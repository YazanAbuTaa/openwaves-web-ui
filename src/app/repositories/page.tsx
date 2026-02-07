"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { GitBranch, ExternalLink, CheckCircle, XCircle } from "lucide-react"

const REPOS = [
  { id: 1, name: "wavesai-core", status: "active", lastCommit: "2 hours ago", ciStatus: "success" },
  { id: 2, name: "wavesai-ui", status: "active", lastCommit: "5 mins ago", ciStatus: "success" },
  { id: 3, name: "poc-fintech-v1", status: "archived", lastCommit: "2 weeks ago", ciStatus: "success" },
  { id: 4, name: "poc-healthcare-analytics", status: "active", lastCommit: "1 day ago", ciStatus: "failed" },
]

export default function RepositoryManagerPage() {
  return (
    <div className="flex h-full flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Repository Manager</h1>
          <p className="text-muted-foreground">Manage your generated POC repositories.</p>
        </div>
        <Button>
          <GitBranch className="mr-2 h-4 w-4" />
          Connect New Repo
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {REPOS.map(repo => (
          <Card key={repo.id}>
            <CardContent className="flex items-center justify-between p-6">
              <div className="flex items-center gap-4">
                <div className="rounded-full bg-muted p-2">
                  <GitBranch className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{repo.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>{repo.status}</span>
                    <span>•</span>
                    <span>Last commit: {repo.lastCommit}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">CI/CD:</span>
                  {repo.ciStatus === 'success' ? (
                    <span className="flex items-center text-sm text-green-600">
                      <CheckCircle className="mr-1 h-4 w-4" /> Passing
                    </span>
                  ) : (
                    <span className="flex items-center text-sm text-red-600">
                      <XCircle className="mr-1 h-4 w-4" /> Failed
                    </span>
                  )}
                </div>
                <Button variant="outline" size="sm">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  View Code
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}