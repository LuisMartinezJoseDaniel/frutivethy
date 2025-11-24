import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const B2BSection = () => {
  return (
    <section
      id="te-liofilizamos"
      className="py-20 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Te liofilizamos
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ofrecemos servicio profesional de liofilización para otras marcas,
            restaurantes, hoteles y tiendas especializadas
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div>
            <h3 className="text-3xl font-bold mb-6 text-foreground">
              Servicios B2B
            </h3>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Contamos con la tecnología y experiencia para liofilizar tus
              productos, preservando sus nutrientes, sabor y propiedades. Ideal
              para:
            </p>

            <div className="space-y-4">
              <Card className="p-6 border-l-4 border-l-primary bg-card">
                <h4 className="font-bold text-lg mb-2 text-card-foreground">
                  🏪 Marcas propias
                </h4>
                <p className="text-muted-foreground">
                  Desarrolla tu línea de productos liofilizados con nuestra
                  tecnología y experiencia
                </p>
              </Card>

              <Card className="p-6 border-l-4 border-l-secondary bg-card">
                <h4 className="font-bold text-lg mb-2 text-card-foreground">
                  🍽️ Restaurantes y hoteles
                </h4>
                <p className="text-muted-foreground">
                  Crea ingredientes únicos y preserva tus creaciones culinarias
                  por más tiempo
                </p>
              </Card>

              <Card className="p-6 border-l-4 border-l-accent bg-card">
                <h4 className="font-bold text-lg mb-2 text-card-foreground">
                  📦 Producción a granel
                </h4>
                <p className="text-muted-foreground">
                  Liofilizamos grandes volúmenes manteniendo la más alta calidad
                </p>
              </Card>

              <Card className="p-6 border-l-4 border-l-primary bg-card">
                <h4 className="font-bold text-lg mb-2 text-card-foreground">
                  🔬 Desarrollo de productos
                </h4>
                <p className="text-muted-foreground">
                  Te asesoramos en la creación de nuevos productos liofilizados
                </p>
              </Card>
            </div>
          </div>

          <div>
            <Card className="p-8 shadow-xl bg-card">
              <h3 className="text-2xl font-bold mb-6 text-card-foreground">
                Solicita información
              </h3>
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-card-foreground">
                    Nombre / Empresa *
                  </label>
                  <Input
                    type="text"
                    placeholder="Tu nombre o razón social"
                    className="w-full"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-card-foreground">
                    Correo electrónico *
                  </label>
                  <Input
                    type="email"
                    placeholder="correo@ejemplo.com"
                    className="w-full"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-card-foreground">
                    Teléfono / WhatsApp
                  </label>
                  <Input
                    type="tel"
                    placeholder="+52 951 123 4567"
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-card-foreground">
                    Cuéntanos sobre tu proyecto *
                  </label>
                  <Textarea
                    placeholder="Describe qué productos te gustaría liofilizar, volúmenes estimados, fechas, etc."
                    className="w-full min-h-[120px]"
                    required
                  />
                </div>

                <Button type="submit" size="lg" className="w-full text-lg py-6">
                  Enviar solicitud
                </Button>

                <p className="text-sm text-muted-foreground text-center">
                  Nos pondremos en contacto contigo en menos de 24 horas
                </p>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default B2BSection;
