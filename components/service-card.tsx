import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { LinkIcon, ArrowRight } from "lucide-react"

interface ServiceCardProps {
  service: {
    id: string
    title: string
    description: string
    icon: string
  }
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Card className="flex flex-col h-full hover:shadow-xl hover:border-primary/20 transition-all duration-300 group bg-card">
      <CardHeader className="space-y-4">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-accent rounded-xl shrink-0 group-hover:bg-primary/10 transition-colors">
            <LinkIcon className="w-6 h-6 text-primary" />
          </div>
          <CardTitle className="text-lg font-semibold text-foreground leading-snug group-hover:text-primary transition-colors">
            {service.title}
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">{service.description}</p>
      </CardContent>
      <CardFooter className="flex flex-col gap-3 pt-6 border-t border-border/50">
        <Link
          href={`/service/${service.id}`}
          className="text-sm text-primary hover:text-primary/80 font-medium flex items-center gap-2 group/link"
        >
          Afficher les détails
          <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
        </Link>
        <Link href="/demande" className="w-full">
          <Button className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-sm h-11">
            Demander une assistance
          </Button>
        </Link>
      </CardFooter>
    </Card>
  )
}
