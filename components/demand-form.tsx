"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LinkIcon, Info, Upload } from "lucide-react"

export function DemandForm() {
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    telephone: "",
    email: "",
    objet: "",
    description: "",
    reference: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    // Handle form submission
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      {/* Form */}
      <div className="lg:col-span-2">
        <Card className="shadow-lg border-border/50">
          <CardHeader className="bg-accent/30 border-b border-border/50 p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-card rounded-xl border-2 border-primary shadow-sm">
                <LinkIcon className="w-6 h-6 text-primary" />
              </div>
              <CardTitle className="text-2xl text-primary font-bold">Attestation fiscale</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-8">
            <form onSubmit={handleSubmit} className="space-y-10">
              {/* Section 1: Informations pour le suivi */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold shadow-sm">
                    1
                  </span>
                  <span className="font-semibold text-lg text-foreground">Informations pour le suivi</span>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="nom" className="text-sm font-medium text-foreground">
                      Nom <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="nom"
                      name="nom"
                      value={formData.nom}
                      onChange={handleChange}
                      required
                      className="h-11 bg-background"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="prenom" className="text-sm font-medium text-foreground">
                      Prénom(s) <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="prenom"
                      name="prenom"
                      value={formData.prenom}
                      onChange={handleChange}
                      required
                      className="h-11 bg-background"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="telephone" className="text-sm font-medium text-foreground">
                    Numéro de téléphone <span className="text-destructive">*</span>
                  </Label>
                  <div className="flex gap-3">
                    <div className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg bg-muted shrink-0 h-11">
                      <span className="text-2xl">🇧🇯</span>
                      <span className="text-sm font-semibold text-foreground">+229</span>
                    </div>
                    <Input
                      id="telephone"
                      name="telephone"
                      type="tel"
                      value={formData.telephone}
                      onChange={handleChange}
                      required
                      className="flex-1 h-11 bg-background"
                      placeholder="00 00 00 00"
                    />
                  </div>
                  {!formData.telephone && <p className="text-xs text-destructive">Veuillez remplir ce champ.</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium text-foreground">
                    Adresse e-mail <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="h-11 bg-background"
                    placeholder="exemple@email.com"
                  />
                </div>
              </div>

              {/* Section 2: Détails de la demande */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold shadow-sm">
                    2
                  </span>
                  <span className="font-semibold text-lg text-foreground">Détails de la demande</span>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="objet" className="text-sm font-medium text-foreground">
                    Objet de la demande <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="objet"
                    name="objet"
                    value={formData.objet}
                    onChange={handleChange}
                    required
                    className="h-11 bg-background"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description" className="text-sm font-medium text-foreground">
                    Description de la demande
                  </Label>
                  <Textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={6}
                    className="resize-none bg-background"
                    placeholder="Décrivez votre demande en détail..."
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium text-foreground">Reçu de paiement ou Récapitulatif</Label>
                  <div className="border-2 border-dashed border-border rounded-xl p-8 text-center bg-accent/20 hover:bg-accent/30 transition-colors cursor-pointer">
                    <Upload className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                    <p className="text-sm text-muted-foreground mb-3">La taille maximale par fichier est de 2Mo</p>
                    <Button type="button" variant="outline" size="sm" className="shadow-sm bg-transparent">
                      + Ajouter un fichier
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reference" className="text-sm font-medium text-foreground">
                    Référence de paiement <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="reference"
                    name="reference"
                    value={formData.reference}
                    onChange={handleChange}
                    required
                    className="h-11 bg-background"
                    placeholder="Code FPD ou ID de transaction"
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground h-12 px-8 text-base font-semibold shadow-md"
              >
                Envoyer la demande
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Sidebar */}
      <div className="lg:col-span-1">
        <Card className="sticky top-24 shadow-lg border-border/50">
          <CardHeader className="bg-primary/5 border-b border-border/50 p-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Info className="w-5 h-5 text-primary" />
              </div>
              <CardTitle className="text-lg font-bold text-primary">Pré requis</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <ul className="space-y-4 text-sm text-foreground/80">
              <li className="flex items-start gap-3 leading-relaxed">
                <span className="text-primary mt-1 font-bold">•</span>
                <span>Référence de la demande</span>
              </li>
              <li className="flex items-start gap-3 leading-relaxed">
                <span className="text-primary mt-1 font-bold">•</span>
                <span>Reçu de paiement ou Récapitulatif</span>
              </li>
              <li className="flex items-start gap-3 leading-relaxed">
                <span className="text-primary mt-1 font-bold">•</span>
                <span>Référence de paiement (Code FPD pour Fedapay ou ID de la transaction externe pour Kkiapay)</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
