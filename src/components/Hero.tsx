import { Button } from "@/components/ui/button";
import Image from "next/image";

const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      <div className="absolute inset-0">
        <Image
          src="/hero-fruits.jpg"
          alt="Frutas frescas liofilizadas de Oaxaca"
          className="object-cover brightness-75"
          fill
          priority
        />
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8 bg-background/90 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-2xl">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground leading-tight">
              Sabor y salud liofilizados de Oaxaca
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-4">
              Transformamos la fruta en experiencias saludables
            </p>
            <p className="text-lg md:text-xl text-muted-foreground font-medium">
              100% natural • Sin azúcar añadida • Sin aditivos • Más del 95% de
              nutrientes conservados
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-12">
            <Button
              size="lg"
              className="text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all"
              asChild
            >
              <a href="#productos">Comprar ahora</a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 rounded-full border-2 hover:bg-primary/5 bg-background/90 backdrop-blur-sm"
              asChild
            >
              <a href="#contacto">Contáctanos</a>
            </Button>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="bg-card/90 backdrop-blur-sm rounded-2xl p-6 shadow-md">
              <p className="text-lg font-semibold text-foreground">
                🌿 El sabor de Oaxaca, conservado al natural
              </p>
            </div>
            <div className="bg-card/90 backdrop-blur-sm rounded-2xl p-6 shadow-md">
              <p className="text-lg font-semibold text-foreground">
                💚 Apoyando a productores locales
              </p>
            </div>
            <div className="bg-card/90 backdrop-blur-sm rounded-2xl p-6 shadow-md">
              <p className="text-lg font-semibold text-foreground">
                ✨ Tecnología de liofilización avanzada
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
