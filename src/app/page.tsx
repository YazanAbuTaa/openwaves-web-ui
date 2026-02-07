import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export default function Home() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-4xl font-bold tracking-tight">Welcome to OpenWaves</h1>
      <p className="text-lg text-muted-foreground">
        The extensible AI POC Builder.
      </p>
      <Button size="lg" asChild>
        <Link href="/new-project">
          <Plus className="mr-2 h-4 w-4" />
          Start New Project
        </Link>
      </Button>
    </div>
  )
}