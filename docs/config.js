/**
 * Dépannage Maz — infos à personnaliser
 * Remplace les valeurs ci-dessous (téléphone, ville, etc.)
 * puis republie le site. Elles alimentent le site, les CTA et le SEO.
 */
window.DEPANNAGE_MAZ = {
  name: "Dépannage Maz",
  legalName: "Dépannage Maz",
  tagline: "Dépannage & remorquage immédiat 24h/24",
  phone: "07 54 91 33 75",
  phoneHref: "tel:+33754913375",
  whatsapp: "33754913375",
  email: "mecalinemotors.contact@gmail.com",
  address: {
    street: "À compléter",
    city: "Votre ville",
    postalCode: "00000",
    region: "Votre département",
    country: "FR",
  },
  hours: "24h/24 — 7j/7",
  openingHoursSpec: ["Mo-Su 00:00-23:59"],
  /** Zone d'intervention affichée sur la page Zone */
  zones: [
    "Votre ville et agglomération",
    "Communes limitrophes",
    "Axes routiers principaux",
    "Intervention rapide sur site",
  ],
  /** URL publique une fois le site en ligne (sans slash final) */
  siteUrl: "https://yankeeeae.github.io/depannage-maz",
  services: [
    {
      id: "depannage",
      title: "Dépannage automobile",
      desc: "Panne moteur, démarrage impossible, diagnostic sur place. Intervention rapide pour vous remettre en route.",
    },
    {
      id: "remorquage",
      title: "Remorquage",
      desc: "Remorquage VL vers garage, domicile ou point de votre choix. Matériel adapté et conduite soignée.",
    },
    {
      id: "batterie",
      title: "Batterie & démarrage",
      desc: "Aide au démarrage, contrôle et remplacement de batterie selon disponibilité.",
    },
    {
      id: "crevaison",
      title: "Crevaison & roue",
      desc: "Changement de roue, réparation temporaire, mise en sécurité sur place.",
    },
    {
      id: "ouverture",
      title: "Ouverture de porte",
      desc: "Clés enfermées ou perdues : ouverture sans casse dans la plupart des cas.",
    },
    {
      id: "accident",
      title: "Assistance accident",
      desc: "Sécurisation, remorquage après accident, coordination avec assurance si besoin.",
    },
  ],
};
