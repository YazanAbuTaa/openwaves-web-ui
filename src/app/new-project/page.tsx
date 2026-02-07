import { POCBuilder } from "@/components/POCBuilder"

export default function NewProjectPage() {
  return (
    <div className="h-full p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">New POC Builder</h1>
        <p className="text-muted-foreground">
          Define your strategy and launch a new Proof of Concept.
        </p>
      </div>
      <div className="h-[calc(100%-100px)] rounded-lg border bg-card p-6 shadow-sm">
        <POCBuilder />
      </div>
    </div>
  )
}