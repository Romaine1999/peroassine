import { Header } from "@/components/header"
import { DemandForm } from "@/components/demand-form"
import { Wrench } from "lucide-react"

export default function DemandePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="bg-secondary text-secondary-foreground py-12 md:py-16 border-b border-border/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-center gap-4">
            <div className="p-3 bg-secondary-foreground/10 rounded-xl">
              <Wrench className="w-8 h-8 md:w-10 md:h-10" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">Demande d&apos;assistance</h1>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
          <DemandForm />
        </div>
      </section>
    </div>
  )
}
