"use client"

import { AppProvider } from "@/components/providers/app-provider"
import { MainLayout } from "@/components/layout/main-layout"

export default function Page() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  )
}
