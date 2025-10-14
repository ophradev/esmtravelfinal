import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogClose,
} from "@/components/ui/dialog";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

import ghanaBeach from "@assets/stock_images/west_african_beach_c_fc27b6e4.jpg";
import senegalBeach from "@assets/stock_images/west_african_beach_c_05dbc12e.jpg";
import beninArchitecture from "@assets/stock_images/traditional_west_afr_6c63a303.jpg";
import ivoireArchitecture from "@assets/stock_images/traditional_west_afr_40315882.jpg";
import wildlife1 from "@assets/stock_images/african_wildlife_sav_50acccc7.jpg";
import wildlife2 from "@assets/stock_images/african_wildlife_sav_23ba0e68.jpg";
import mosque from "@assets/stock_images/west_african_mosque__bf107339.jpg";
import waterfall from "@assets/stock_images/african_waterfall_tr_a3248378.jpg";
import culture from "@assets/stock_images/west_african_cultura_2bca2a8e.jpg";
import safari from "@assets/stock_images/african_safari_lands_0ebde75b.jpg";

interface GalleryImage {
  src: string;
  country: string;
  title: string;
}

export default function Gallery() {
  const [selectedCountry, setSelectedCountry] = useState<string>("Tous");
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const images: GalleryImage[] = [
    { src: ghanaBeach, country: "Ghana", title: "Plages du Ghana" },
    { src: senegalBeach, country: "Sénégal", title: "Côtes du Sénégal" },
    { src: beninArchitecture, country: "Bénin", title: "Architecture du Bénin" },
    { src: ivoireArchitecture, country: "Côte d'Ivoire", title: "Patrimoine Ivoirien" },
    { src: wildlife1, country: "Burkina Faso", title: "Faune Burkinabè" },
    { src: wildlife2, country: "Togo", title: "Nature du Togo" },
    { src: mosque, country: "Mali", title: "Mosquée de Djenné" },
    { src: waterfall, country: "Burkina Faso", title: "Cascades de Banfora" },
    { src: culture, country: "Ghana", title: "Culture Traditionnelle" },
    { src: safari, country: "Sénégal", title: "Safari au Sénégal" },
  ];

  const countries = ["Tous", "Ghana", "Sénégal", "Bénin", "Côte d'Ivoire", "Burkina Faso", "Togo", "Mali"];

  const filteredImages =
    selectedCountry === "Tous"
      ? images
      : images.filter((img) => img.country === selectedCountry);

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % filteredImages.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(
        (selectedImage - 1 + filteredImages.length) % filteredImages.length
      );
    }
  };

  return (
    <section id="gallery" className="py-20 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-center"
          data-testid="text-gallery-title"
        >
          Nos Destinations : L'Afrique de l'Ouest en Images
        </h2>
        <p className="text-lg md:text-xl text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
          Explorez la beauté et la diversité de l'Afrique de l'Ouest à travers
          notre galerie
        </p>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {countries.map((country) => (
            <Button
              key={country}
              variant={selectedCountry === country ? "default" : "outline"}
              onClick={() => setSelectedCountry(country)}
              className="rounded-full"
              data-testid={`button-filter-${country.toLowerCase()}`}
            >
              {country}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredImages.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(index)}
              className="relative aspect-square rounded-lg overflow-hidden group hover:scale-105 transition-transform duration-300"
              data-testid={`image-gallery-${index}`}
            >
              <img
                src={image.src}
                alt={image.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <div className="text-white">
                  <p className="font-semibold">{image.title}</p>
                  <p className="text-sm text-white/80">{image.country}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <Dialog open={selectedImage !== null} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-5xl p-0 bg-black/95">
          <DialogClose className="absolute top-4 right-4 z-50">
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
              <X className="h-6 w-6" />
            </Button>
          </DialogClose>

          {selectedImage !== null && (
            <div className="relative">
              <img
                src={filteredImages[selectedImage].src}
                alt={filteredImages[selectedImage].title}
                className="w-full max-h-[80vh] object-contain"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
                <h3 className="text-2xl font-bold mb-1">
                  {filteredImages[selectedImage].title}
                </h3>
                <p className="text-white/80">
                  {filteredImages[selectedImage].country}
                </p>
              </div>

              <Button
                variant="ghost"
                size="icon"
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20"
                data-testid="button-prev-image"
              >
                <ChevronLeft className="h-8 w-8" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20"
                data-testid="button-next-image"
              >
                <ChevronRight className="h-8 w-8" />
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
