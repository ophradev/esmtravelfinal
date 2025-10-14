import { Card } from "@/components/ui/card";
import aboutImage from "@assets/stock_images/vibrant_african_mark_cd082864.jpg";

export default function About() {
  return (
    <section id="about" className="py-20 md:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-12 text-center"
          data-testid="text-about-title"
        >
          À Propos d'ESM Travel : Votre Partenaire de Voyage en Afrique de
          l'Ouest
        </h2>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <Card className="p-8 backdrop-blur-sm bg-card/80">
              <p className="text-base md:text-lg text-card-foreground leading-relaxed mb-4">
                Fondée avec la vision de révéler la richesse culturelle,
                historique et naturelle de l'Afrique de l'Ouest,{" "}
                <strong className="text-primary">ESM Travel</strong> est votre
                agence de tourisme dédiée. Forts d'une connaissance approfondie
                des paysages, des traditions et des opportunités uniques de la
                région, nous nous engageons à offrir des expériences de voyage
                authentiques, sécurisées et inoubliables.
              </p>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-4">
                Que vous soyez en quête d'aventure, de détente, de découvertes
                culturelles ou de voyages d'affaires, notre équipe passionnée et
                expérimentée conçoit pour vous des itinéraires sur mesure qui
                reflètent vos envies et respectent votre budget.
              </p>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                De la côte dorée du Ghana aux dunes du Sahel, des marchés
                colorés de Dakar aux sites classés au patrimoine mondial de
                l'UNESCO, nous vous accompagnons à chaque étape de votre
                périple ouest-africain.
              </p>
            </Card>
          </div>

          <div className="relative h-96 md:h-full min-h-[400px] rounded-2xl overflow-hidden">
            <img
              src={aboutImage}
              alt="Marché africain coloré"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
