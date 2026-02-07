---
name: WavesAI UI Development
overview: Build the extensible React-based UI for WavesAI, a plug-and-play POC builder. The system will feature a "Light & Clean" enterprise aesthetic, a persistent sidebar for project tracking, and dedicated "Labs" for AI agent interaction. We will use Next.js, Shadcn UI, and mock data to simulate the autonomous agent workflow.
todos: []
isProject: false
---

# WavesAI UI - Development Plan

## 1. Project Initialization

- Initialize Next.js 14+ project (App Router, TypeScript, Tailwind CSS).
- Configure "Light & Clean" theme variables (slate/zinc palette).
- Install `shadcn/ui` and core components (Button, Card, Input, Sheet, Sidebar, Form, Steps/Tabs).
- Install `lucide-react` for iconography.
- Set up `zustand` for global state management (Project Store, Agent Store).

## 2. Core Architecture & Layout

- **App Shell (`layout.tsx`):**
  - **Left Sidebar:** Persistent "Projects" view.
    - Displays active projects with status indicators (Green/Yellow/Red).
    - Shows which Agent is currently "Occupied" on a project.
  - **Main Content Area:** Dynamic route rendering.
  - **Navigation:** Access to the 5 Labs, Project Manager, and Repo Manager.

## 3. The "POC Builder" Engine (Wizard)

- Create a multi-step form implementation for the 12 Strategic Stages:
  1. Discovery & Vision
  2. Current State Assessment
  3. Use Case Identification
  4. Strategic Roadmap
  5. Business Case
  6. Operating Model
  7. Data & Tech Enablement
  8. Responsible AI
  9. Talent & Change
  10. Pilot Design
  11. Scale & Industrialization
  12. Deployment & Transition
- **Output:** A summary view that "triggers" the mock repository creation.

## 4. The "Labs" Interface

- Create dynamic routes for each lab:
  - `/labs/ai-ml`
  - `/labs/ui-ux`
  - `/labs/business-insights`
  - `/labs/devops`
  - `/labs/full-stack`
- **Lab Layout:**
  - **Chat Interface:** To speak with the "Lab Supervisor" (Agent).
  - **Workspace Panel:** To view artifacts (code, logs, designs) produced by the agent.

## 5. Management Views

- **Project Manager (`/project-manager`):**
  - High-level roadmap/Kanban view of all projects.
  - "Agent Allocation" view.
- **Repository Manager (`/repositories`):**
  - List view of all repositories (Active/Archived).
  - Status of CI/CD pipelines (Mocked).

## 6. Mock Data Layer

- Implement `services/mockData.ts`:
  - Simulate 24/7 Agent activity (randomized progress updates).
  - Mock deployment logs for the "DevOps" lab.
  - Mock repository lists.

## 7. Refinement

- Ensure responsive design.
- Polish UI interactions (toasts for agent messages, loading states).

