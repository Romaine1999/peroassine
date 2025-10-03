import { Input } from "@/components/ui/input"
import { ServiceCard } from "@/components/service-card"
import { Header } from "@/components/header"
import { Phone, Search } from "lucide-react"
import Image from "next/image"

const services = [
  {
    id: "candidature-vsat",
    title: "Candidature pour la formation sur la transmission satellitaire par VSAT",
    description: "Ce service offre à chaque citoyen béninois une assistance pour...",
    icon: "link",
  },
  {
    id: "attestation-fiscale",
    title: "Attestation fiscale",
    description: "Ce service offre à chaque citoyen béninois une assistance pour toute question relative à l'Attest...",
    icon: "link",
  },
  {
    id: "autorisation-diffusion",
    title: "Autorisation de diffusion de la coupe du monde",
    description: "Ce service offre à chaque citoyen béninois une assistance pour...",
    icon: "link",
  },
  {
    id: "classement-etablissement",
    title: "Demande de classement pour établissement d'hébergement touristique",
    description: "Ce service offre à chaque citoyen béninois une assistance pour...",
    icon: "link",
  },
  {
    id: "delivrance-attestation",
    title: "Délivrance d'attestation de non production de la commande publique",
    description: "Ce service offre à chaque citoyen béninois une assistance pour toute question relative à la Déliv...",
    icon: "link",
  },
  {
    id: "inscription-hypotheque",
    title: "Inscription d'hypothèque",
    description: "Ce service offre à chaque citoyen béninois une assistance pour toute question relative à l'Inscri...",
    icon: "link",
  },
  {
    id: "notifications-diverses",
    title:
      "Notifications diverses (changements de directeur, changements statuts, fermetures provisoires, etc.) pour établissement d'hébergement touristique",
    description: "",
    icon: "link",
  },
  {
    id: "licence-agence-voyage",
    title: "Demande de licence [AGENCE DE VOYAGE]",
    description: "Ce service offre à chaque citoyen béninois une assistance pour...",
    icon: "link",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="bg-card py-16 md:py-24 lg:py-32 border-b border-border/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-primary leading-tight tracking-tight">
                  Centre de services
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
                  Accédez à tous les services numériques de l&apos;ASIN en un seul endroit
                </p>
              </div>
              <div className="relative max-w-xl">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Rechercher un service..."
                  className="w-full h-14 pl-12 pr-4 text-base bg-background border-border shadow-sm"
                />
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="relative w-full h-[400px] rounded-2xl overflow-hidden">
                <Image
                  src="/service-center-illustration-with-computer-and-chat.jpg"
                  alt="Service center illustration"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Banner */}
      <section className="bg-secondary text-secondary-foreground py-6">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-center md:text-left">
            <span className="text-base md:text-lg font-medium">
              Besoin d&apos;une assistance rapide ? Contactez-nous !
            </span>
            <div className="flex items-center gap-3 bg-secondary-foreground/10 px-6 py-3 rounded-full">
              <Phone className="w-5 h-5" />
              <span className="text-xl md:text-2xl font-semibold tracking-tight">+229 0191380000</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12 md:mb-16 space-y-3">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary tracking-tight">
              Tous les services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Découvrez l&apos;ensemble de nos services numériques disponibles
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
