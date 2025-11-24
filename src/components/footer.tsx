const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2">
            <h3 className="text-3xl font-bold mb-4">FRÜVETHY</h3>
            <p className="text-primary-foreground/90 leading-relaxed mb-4">
              Productora de Alimentos, Bebidas y Liofilizados del Sur SAPI de CV
            </p>
            <p className="text-primary-foreground/80 text-sm">
              Innovación en alimentos liofilizados naturales, apoyando al campo
              mexicano y preservando los sabores de Oaxaca.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-lg">Enlaces</h4>
            <ul className="space-y-3 text-primary-foreground/80">
              <li>
                <a
                  href="#inicio"
                  className="hover:text-secondary transition-colors"
                >
                  Inicio
                </a>
              </li>
              <li>
                <a
                  href="#productos"
                  className="hover:text-secondary transition-colors"
                >
                  Productos
                </a>
              </li>
              <li>
                <a
                  href="#nosotros"
                  className="hover:text-secondary transition-colors"
                >
                  Nosotros
                </a>
              </li>
              <li>
                <a
                  href="#te-liofilizamos"
                  className="hover:text-secondary transition-colors"
                >
                  Te liofilizamos
                </a>
              </li>
              <li>
                <a
                  href="#contacto"
                  className="hover:text-secondary transition-colors"
                >
                  Contacto
                </a>
              </li>
              <li>
                <a
                  href="https://lovable.dev/projects/64aa01f1-2303-4795-b8cb-d8f0a21feb3e"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-secondary transition-colors font-semibold"
                >
                  📋 Políticas y Normas
                </a>
              </li>
              <li>
                <a
                  href="https://lovable.dev/projects/bf120f25-fb4f-46c0-ba45-fce582c8ec50"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-secondary transition-colors font-semibold"
                >
                  🔄 Políticas de Devoluciones
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-lg">Contacto</h4>
            <div className="space-y-3 text-primary-foreground/80">
              <p>
                📍 San Sebastián Tutla
                <br />
                Oaxaca, México
              </p>
              <p>📧 contacto@fruvethy.com</p>
              <p>💬 WhatsApp</p>
              <div className="flex gap-4 mt-4">
                <a href="#" className="hover:text-secondary transition-colors">
                  Facebook
                </a>
                <a href="#" className="hover:text-secondary transition-colors">
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center">
          <p className="text-primary-foreground/70 text-sm">
            &copy; 2025 Früvethy - Productora de Alimentos, Bebidas y
            Liofilizados del Sur SAPI de CV. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
