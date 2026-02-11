"use client"

import { useAppContext } from "@/lib/store"
import { KanbanBoard } from "@/components/tasks/kanban-board"
import { TodoView } from "@/components/tasks/todo-view"
import { TableView } from "@/components/tasks/table-view"
import { ListView } from "@/components/tasks/list-view"

export function MainContent() {
  const { activeView } = useAppContext()

  return (
    <main className="min-h-0 w-full flex-1 overflow-auto bg-background p-6">
      {activeView === "board" && <KanbanBoard />}
      {activeView === "todo" && <TodoView />}
      {activeView === "table" && <TableView />}
      {activeView === "list" && <ListView />}
    </main>
  )
}
