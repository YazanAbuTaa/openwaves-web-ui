"use client"

import { useParams } from "next/navigation"
import { LabWorkspace } from "@/components/LabWorkspace"
import BusinessIntelligenceLab from "@/components/labs/BusinessIntelligenceLab"

export default function LabPage() {
  const params = useParams()
  const labId = params.labId as string

  if (labId === 'business-insights') {
    return <BusinessIntelligenceLab />
  }

  return <LabWorkspace />
}