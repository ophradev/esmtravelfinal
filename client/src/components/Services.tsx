import { Card, CardHeader, CardContent } from "@/components/ui/card";

interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
  index: number;
}

function ServiceCard({ icon, title, description, index }: ServiceCardProps) {
  return (
    <Card
      className="hover:-translate-y-2 transition-all duration-300 border-l-4 border-l-primary"
      data-testid={`card-service-${index}`}
    >
      <CardHeader>
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0">
            <i
              className={`${icon} text-3xl text-primary`}
              aria-hidden="true"
            ></i>
          </div>
          <h3 className="font-heading text-xl md:text-2xl font-bold text-card-foreground">
            {title}
          </h3>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-base text-muted-foreground leading-relaxed">
          {description}
        </p>
      </CardContent>
    </Card>
  );
}

export default function Services() {
  const services = [
    {
      icon: "fas fa-map-marked-alt",
      title: "Voyages Personnalisés",
      description:
        "Conception d'itinéraires uniques adaptés à vos envies, votre budget et vos contraintes. Excursions culturelles, safaris photo, treks en nature, séjours balnéaires, voyages d'affaires.",
    },
    {
      icon: "fas fa-hotel",
      title: "Hébergement & Logistique",
      description:
        "Sélection rigoureuse d'hôtels, lodges et hébergements authentiques, réservation de transports locaux (vols internes, véhicules avec chauffeur, etc.).",
    },
    {
      icon: "fas fa-user-friends",
      title: "Guides Experts",
      description:
        "Mise à disposition de guides locaux francophones et anglophones, connaissant parfaitement la région et ses secrets.",
    },
    {
      icon: "fas fa-shield-alt",
      title: "Assistance & Sécurité",
      description:
        "Assistance 24/7 sur place, conseils santé et sécurité, gestion des formalités (visas si applicable).",
    },
    {
      icon: "fas fa-users",
      title: "Forfaits Groupes & Événements",
      description:
        "Organisation de voyages pour groupes, séminaires, incentives et événements spéciaux en Afrique de l'Ouest.",
    },
    {
      icon: "fas fa-globe-africa",
      title: "Découverte Culturelle",
      description:
        "Immersion authentique dans les traditions locales, rencontres avec les artisans, participation aux festivals et cérémonies culturelles.",
    },
  ];

  return (
    <section id="services" className="py-20 md:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-center"
          data-testid="text-services-title"
        >
          Nos Services : L'Art du Voyage Sur Mesure
        </h2>
        <p className="text-lg md:text-xl text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
          Des solutions complètes pour faire de votre voyage en Afrique de
          l'Ouest une expérience exceptionnelle
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
