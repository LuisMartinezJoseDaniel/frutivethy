import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Facebook, Instagram } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contacto" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Contacto
          </h2>
          <p className="text-xl text-muted-foreground">
            Estamos en Oaxaca, listos para atenderte
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div>
            <Card className="p-8 h-full bg-card shadow-lg">
              <h3 className="text-2xl font-bold mb-6 text-card-foreground">
                Información de contacto
              </h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="text-3xl">📍</div>
                  <div>
                    <h4 className="font-bold text-lg mb-1 text-card-foreground">
                      Ubicación
                    </h4>
                    <p className="text-muted-foreground">
                      San Sebastián Tutla, Oaxaca
                      <br />
                      México
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-3xl">📧</div>
                  <div>
                    <h4 className="font-bold text-lg mb-1 text-card-foreground">
                      Correo electrónico
                    </h4>
                    <a
                      href="mailto:contacto@fruvethy.com"
                      className="text-primary hover:underline"
                    >
                      contacto@fruvethy.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-3xl">💬</div>
                  <div>
                    <h4 className="font-bold text-lg mb-1 text-card-foreground">
                      WhatsApp
                    </h4>
                    <p className="text-muted-foreground mb-2">
                      Contáctanos directamente por WhatsApp
                    </p>
                    <Button className="mt-2">Enviar mensaje</Button>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-3xl">🌐</div>
                  <div>
                    <h4 className="font-bold text-lg mb-1 text-card-foreground">
                      Redes sociales
                    </h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Síguenos en nuestras redes
                    </p>
                    <div className="flex gap-3">
                      <a
                        href="https://www.tiktok.com/@holafruvethy?is_from_webapp=1&sender_device=pc"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-colors"
                        aria-label="TikTok"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                        </svg>
                      </a>
                      <a
                        href="https://www.pinterest.com.mx/HolaFruvethy/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-colors"
                        aria-label="Pinterest"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M12 2C6.477 2 2 6.477 2 12c0 4.237 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.181-.78 1.172-4.97 1.172-4.97s-.299-.6-.299-1.486c0-1.39.806-2.428 1.81-2.428.852 0 1.264.64 1.264 1.408 0 .858-.546 2.14-.828 3.33-.236.995.5 1.807 1.48 1.807 1.778 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.177-4.068-2.845 0-4.515 2.135-4.515 4.34 0 .859.331 1.781.745 2.281a.3.3 0 0 1 .069.288l-.278 1.133c-.044.183-.145.223-.335.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.965-.525-2.291-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.523 0 10-4.477 10-10S17.523 2 12 2z" />
                        </svg>
                      </a>
                      <a
                        href="https://www.facebook.com/Fr%C3%BCvethy-708321312704839"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-colors"
                        aria-label="Facebook"
                      >
                        <Facebook size={24} />
                      </a>
                      <a
                        href="https://www.instagram.com/fruvethy/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-colors"
                        aria-label="Instagram"
                      >
                        <Instagram size={24} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div>
            <Card className="p-8 shadow-lg bg-card">
              <h3 className="text-2xl font-bold mb-6 text-card-foreground">
                Envíanos un mensaje
              </h3>
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-card-foreground">
                    Nombre *
                  </label>
                  <Input
                    type="text"
                    placeholder="Tu nombre"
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
                    Teléfono
                  </label>
                  <Input
                    type="tel"
                    placeholder="+52 951 123 4567"
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-card-foreground">
                    Mensaje *
                  </label>
                  <Textarea
                    placeholder="Escribe tu mensaje aquí..."
                    className="w-full min-h-[150px]"
                    required
                  />
                </div>

                <Button type="submit" size="lg" className="w-full text-lg py-6">
                  Enviar mensaje
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
