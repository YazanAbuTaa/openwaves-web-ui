"use client"

import { useState } from "react"
import { useStore } from "@/store/useStore"
import { X, Minus, Maximize2, Minimize2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

// Import artifact types dynamically or statically
import ReportBuilder from "./types/ReportBuilder"
import SlideDeck from "./types/SlideDeck"

const ARTIFACT_COMPONENTS: Record<string, React.ComponentType<{ data: any }>> = {
  report: ReportBuilder,
  slides: SlideDeck,
  // Add more types here (e.g., code, preview)
}

export function ArtifactContainer() {
  const { artifacts } = useStore()
  
  // Only show open artifacts
  const openArtifacts = artifacts.filter(a => a.isOpen)

  if (openArtifacts.length === 0) return null

  return (
    <div className="fixed right-0 top-0 bottom-0 z-50 pointer-events-none flex flex-col items-end justify-end p-4 gap-4">
      {openArtifacts.map((artifact, index) => (
        <ArtifactWindow 
          key={artifact.id} 
          artifact={artifact} 
          index={index}
          total={openArtifacts.length}
        />
      ))}
    </div>
  )
}

function ArtifactWindow({ artifact }: { artifact: any, index?: number, total?: number }) {
  const { closeArtifact, minimizeArtifact } = useStore()
  const [isMaximized, setIsMaximized] = useState(false)
  
  const Component = ARTIFACT_COMPONENTS[artifact.type]

  if (!Component) return null

  if (artifact.isMinimized) {
    return (
      <div className="pointer-events-auto bg-background border rounded-t-lg shadow-lg w-64 h-10 flex items-center justify-between px-3">
        <span className="text-sm font-medium truncate">{artifact.title}</span>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => minimizeArtifact(artifact.id, false)}>
            <Maximize2 size={12} />
          </Button>
          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => closeArtifact(artifact.id)}>
            <X size={12} />
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div 
      className={cn(
        "pointer-events-auto bg-background border rounded-lg shadow-2xl flex flex-col transition-all duration-300 ease-in-out",
        isMaximized 
          ? "fixed inset-4 w-auto h-auto z-[60]" 
          : "w-[600px] h-[800px] max-h-[calc(100vh-2rem)]"
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-3 border-b bg-muted/30 cursor-move">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold uppercase text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
            {artifact.type}
          </span>
          <span className="font-medium text-sm">{artifact.title}</span>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => minimizeArtifact(artifact.id, true)}>
            <Minus size={14} />
          </Button>
          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setIsMaximized(!isMaximized)}>
            {isMaximized ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
          </Button>
          <Button variant="ghost" size="icon" className="h-6 w-6 hover:bg-destructive hover:text-destructive-foreground" onClick={() => closeArtifact(artifact.id)}>
            <X size={14} />
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto bg-muted/10">
        <Component data={artifact.content} />
      </div>
    </div>
  )
}