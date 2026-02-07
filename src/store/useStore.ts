import { create } from 'zustand'

export type ProjectStatus = 'planning' | 'in_progress' | 'completed' | 'error'

export interface Project {
  id: string
  name: string
  status: ProjectStatus
  currentStage: number // 1-12
  agentId?: string
  progress: number // 0-100
  logs: string[]
}

export type AgentRole = 'AI/ML' | 'UI/UX' | 'Business Insights' | 'DevOps' | 'Full Stack' | 'Project Manager'

export interface Agent {
  id: string
  name: string
  role: AgentRole
  status: 'idle' | 'busy'
  currentProjectId?: string
}

export interface Artifact {
  id: string
  title: string
  type: 'report' | 'slides' | 'code' | 'preview' | 'generic'
  content: unknown
  isOpen: boolean
  isMinimized: boolean
}

interface StoreState {
  projects: Project[]
  agents: Agent[]
  activeProjectId: string | null
  artifacts: Artifact[]
  
  // Actions
  addProject: (project: Project) => void
  setActiveProject: (id: string | null) => void
  updateProject: (id: string, updates: Partial<Project>) => void
  assignAgent: (agentId: string, projectId: string) => void
  releaseAgent: (agentId: string) => void
  addLog: (projectId: string, message: string) => void
  
  // Artifact Actions
  openArtifact: (artifact: Artifact) => void
  closeArtifact: (id: string) => void
  minimizeArtifact: (id: string, isMinimized: boolean) => void
}

export const useStore = create<StoreState>((set) => ({
  projects: [],
  agents: [
    { id: 'agent-ai', name: 'Dr. Neural', role: 'AI/ML', status: 'idle' },
    { id: 'agent-ui', name: 'Pixel Perfect', role: 'UI/UX', status: 'idle' },
    { id: 'agent-biz', name: 'Biz Strategist', role: 'Business Insights', status: 'idle' },
    { id: 'agent-devops', name: 'Ops Master', role: 'DevOps', status: 'idle' },
    { id: 'agent-full', name: 'Stack Overflow', role: 'Full Stack', status: 'idle' },
    { id: 'agent-pm', name: 'The Boss', role: 'Project Manager', status: 'idle' },
  ],
  activeProjectId: null,
  artifacts: [],

  addProject: (project) => set((state) => ({ projects: [...state.projects, project] })),
  setActiveProject: (id) => set({ activeProjectId: id }),
  updateProject: (id, updates) => set((state) => ({
    projects: state.projects.map((p) => (p.id === id ? { ...p, ...updates } : p)),
  })),
  assignAgent: (agentId, projectId) => set((state) => ({
    agents: state.agents.map((a) => (a.id === agentId ? { ...a, status: 'busy', currentProjectId: projectId } : a)),
    projects: state.projects.map((p) => (p.id === projectId ? { ...p, agentId } : p)),
  })),
  releaseAgent: (agentId) => set((state) => ({
    agents: state.agents.map((a) => (a.id === agentId ? { ...a, status: 'idle', currentProjectId: undefined } : a)),
  })),
  addLog: (projectId, message) => set((state) => ({
    projects: state.projects.map((p) => (p.id === projectId ? { ...p, logs: [...p.logs, `[${new Date().toISOString()}] ${message}`] } : p)),
  })),

  openArtifact: (artifact) => set((state) => {
    const exists = state.artifacts.find(a => a.id === artifact.id)
    if (exists) {
      return {
        artifacts: state.artifacts.map(a => a.id === artifact.id ? { ...a, isOpen: true, isMinimized: false } : a)
      }
    }
    return { artifacts: [...state.artifacts, { ...artifact, isOpen: true, isMinimized: false }] }
  }),
  closeArtifact: (id) => set((state) => ({
    artifacts: state.artifacts.filter(a => a.id !== id)
  })),
  minimizeArtifact: (id, isMinimized) => set((state) => ({
    artifacts: state.artifacts.map(a => a.id === id ? { ...a, isMinimized } : a)
  })),
}))