"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useStore } from "@/store/useStore"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import { CheckCircle2, Circle } from "lucide-react"

const STAGES = [
  "Discovery & Vision",
  "Current State Assessment",
  "Use Case Identification",
  "Strategic Roadmap",
  "Business Case",
  "Operating Model",
  "Data & Tech Enablement",
  "Responsible AI",
  "Talent & Change",
  "Pilot Design",
  "Scale & Industrialization",
  "Deployment & Transition"
]

export function POCBuilder() {
  const router = useRouter()
  const { addProject } = useStore()
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState<Record<string, string>>({})
  const [projectName, setProjectName] = useState("")

  const handleNext = () => {
    if (currentStep < STAGES.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      handleFinish()
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleFinish = () => {
    const newProject = {
      id: `proj-${Date.now()}`,
      name: projectName || "Untitled Project",
      status: "planning" as const,
      currentStage: 1,
      progress: 0,
      logs: [`[${new Date().toISOString()}] Project initialized.`],
    }
    addProject(newProject)
    router.push("/project-manager")
  }

  return (
    <div className="flex h-full gap-6">
      {/* Steps Sidebar */}
      <div className="w-64 shrink-0 space-y-1 border-r pr-6">
        <h3 className="mb-4 text-lg font-semibold">Strategy Stages</h3>
        {STAGES.map((stage, index) => (
          <div
            key={index}
            className={cn(
              "flex items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors",
              index === currentStep
                ? "bg-primary text-primary-foreground"
                : index < currentStep
                ? "text-muted-foreground"
                : "text-muted-foreground/50"
            )}
          >
            {index < currentStep ? (
              <CheckCircle2 className="h-4 w-4" />
            ) : (
              <Circle className="h-4 w-4" />
            )}
            <span>{stage}</span>
          </div>
        ))}
      </div>

      {/* Form Area */}
      <div className="flex-1">
        <Card className="h-full border-none shadow-none">
          <CardHeader>
            <CardTitle>{STAGES[currentStep]}</CardTitle>
            <CardDescription>
              Define the requirements and strategy for this stage.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {currentStep === 0 && (
              <div className="space-y-2">
                <Label htmlFor="projectName">Project Name</Label>
                <Input
                  id="projectName"
                  placeholder="Enter project name..."
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                />
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor={`input-${currentStep}`}>
                Key Requirements / Notes for {STAGES[currentStep]}
              </Label>
              <textarea
                id={`input-${currentStep}`}
                className="flex min-h-[200px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                placeholder={`Describe your strategy for ${STAGES[currentStep]}...`}
                value={formData[STAGES[currentStep]] || ""}
                onChange={(e) =>
                  setFormData({ ...formData, [STAGES[currentStep]]: e.target.value })
                }
              />
            </div>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={currentStep === 0}
            >
              Back
            </Button>
            <Button onClick={handleNext}>
              {currentStep === STAGES.length - 1 ? "Create Project" : "Next"}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}