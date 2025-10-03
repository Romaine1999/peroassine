import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Search, HelpCircle, LogIn } from "lucide-react"

export function Header() {
  return (
    <header className="bg-card border-b border-border/50 sticky top-0 z-50 backdrop-blur-sm bg-card/95">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20 md:h-24">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="relative w-36 md:w-44 h-12">
              <Image
                src="/asin-logo-information-et-du-numerique-republique-d.jpg"
                alt="ASIN"
                fill
                className="object-contain"
              />
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/demande"
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
            >
              Faire une demande
            </Link>
            <Link
              href="/faq"
              className="flex items-center gap-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
            >
              <HelpCircle className="w-4 h-4" />
              FAQ
            </Link>
            <Link
              href="/connexion"
              className="flex items-center gap-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
            >
              <LogIn className="w-4 h-4" />
              Se connecter
            </Link>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm">
              <Search className="w-4 h-4 mr-2" />
              Suivre mon ticket
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="icon" className="md:hidden">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </Button>
        </div>
      </div>
    </header>
  )
}
